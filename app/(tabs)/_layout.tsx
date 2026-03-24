import { KanjiHeader } from '@/components/KanjiHeader';
import { iconSize } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { useProgressStore } from '@/stores/progressStore';
import { Tabs } from 'expo-router';
import { BookOpen, Languages, User } from 'lucide-react-native';
import React from 'react';

export default function TabLayout() {
  const colors = useThemeColors();
  // Optimized: compute directly in selector to avoid calling function on every render
  const dueCount = useProgressStore((s) => s.getDueCards().length);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBarBg,
          borderTopColor: colors.divider,
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: colors.backgroundSecondary,
        },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '한자',
          header: () => <KanjiHeader />,
          tabBarIcon: ({ color, focused }) => (
            <Languages
              size={iconSize.tabBar}
              color={color}
              strokeWidth={focused ? 2 : 1.5}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="review"
        options={{
          title: '복습',
          headerTitle: '오늘의 복습',
          tabBarBadge: dueCount > 0 ? dueCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.accent,
            fontSize: 10,
            minWidth: 18,
            height: 18,
          },
          tabBarIcon: ({ color, focused }) => (
            <BookOpen
              size={iconSize.tabBar}
              color={color}
              strokeWidth={focused ? 2 : 1.5}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '마이',
          headerTitle: '마이페이지',
          tabBarIcon: ({ color, focused }) => (
            <User
              size={iconSize.tabBar}
              color={color}
              strokeWidth={focused ? 2 : 1.5}
            />
          ),
        }}
      />
    </Tabs>
  );
}
