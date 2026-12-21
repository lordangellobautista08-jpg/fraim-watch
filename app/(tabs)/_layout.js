
// app/(tabs)/_layout.js
// The bottom navigation bar: Home, Browse, My List, Profile.
// - Library and Characters are no longer tabs. They live inside the Marvel
//   hub (app/universe/marvel), which you open from Browse.
// - Active tab uses the current ACCENT color, so it turns purple or green when
//   a pathway is switched on.
// - The bar adds the phone's bottom safe-area inset, so it never sits under
//   Android's gesture bar or navigation buttons.

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, layout } from '../../src/theme';

// Builds the icon for a tab: filled when active, outline when not
const tabIcon =
  (name) =>
  ({ color, focused }) =>
    <Ionicons name={focused ? name : `${name}-outline`} size={22} color={color} />;

export default function TabsLayout() {
  const { colors, accent } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: accent.soft,
        tabBarInactiveTintColor: colors.muted,
        tabBarHideOnKeyboard: true,
        tabBarAllowFontScaling: false,
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 11 },
        tabBarStyle: {
          backgroundColor: colors.surfaceDeep,
          borderTopColor: colors.line,
          borderTopWidth: 1,
          height: layout.tabBarHeight + bottomPad,
          paddingTop: 8,
          paddingBottom: bottomPad,
        },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: tabIcon('home') }} />
      <Tabs.Screen name="browse" options={{ title: 'Browse', tabBarIcon: tabIcon('compass') }} />
      <Tabs.Screen name="my-list" options={{ title: 'My List', tabBarIcon: tabIcon('bookmark') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: tabIcon('person') }} />
    </Tabs>
  );
}
