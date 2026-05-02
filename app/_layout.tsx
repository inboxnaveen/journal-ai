import '../tamagui.generated.css'

import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native'
import { Slot } from 'expo-router'
import { useColorScheme } from 'react-native'
import { TamaguiProvider } from 'tamagui'

import { SafeAreaProvider } from 'react-native-safe-area-context'
import { ModalProvider } from '../contexts/ModalContext'
import { tamaguiConfig } from '../tamagui.config'

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}

export default function RootLayout() {
  const colorScheme = useColorScheme()

  return (
    <SafeAreaProvider>
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <TamaguiProvider config={tamaguiConfig} defaultTheme={colorScheme!}>
        <ModalProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
         <Slot />
        </ThemeProvider>
        </ModalProvider>
      </TamaguiProvider>
    </ClerkProvider>
    </SafeAreaProvider>
  )
}