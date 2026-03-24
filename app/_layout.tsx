import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { TouchableOpacity } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ChevronLeft } from 'lucide-react-native';
import 'react-native-reanimated';

import { spacing } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { useThemeStore } from '@/stores/themeStore';

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colors = useThemeColors();
  const themeMode = useThemeStore((s) => s.mode);

  // Build dynamic navigation theme
  const navigationTheme = useMemo(() => {
    const baseTheme = themeMode === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...baseTheme,
      colors: {
        ...baseTheme.colors,
        primary: colors.accent,
        background: colors.background,
        card: colors.backgroundSecondary,
        text: colors.text,
        border: colors.divider,
        notification: colors.accent,
      },
    };
  }, [themeMode, colors]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
        <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="kanji/[character]"
          options={{
            headerShown: false,
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="auth/login"
          options={{
            headerShown: false,
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen
          name="search"
          options={{
            headerTitle: '검색',
            headerStyle: {
              backgroundColor: colors.backgroundSecondary,
            },
            headerTintColor: colors.text,
            headerShadowVisible: false,
            animation: 'slide_from_right',
            headerBackVisible: false,
            headerLeft: ({ tintColor }) => (
              <TouchableOpacity
                onPress={() => router.back()}
                style={{
                  paddingLeft: spacing.md,
                  backgroundColor: 'transparent',
                }}
                activeOpacity={0.7}
              >
                <ChevronLeft size={24} color={tintColor} />
              </TouchableOpacity>
            ),
          }}
        />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
