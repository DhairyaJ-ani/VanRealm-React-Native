import { Drawer } from "expo-router/drawer";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../../constants/theme";

export default function DrawerLayout() {
  return (
    <Drawer
        screenOptions={{
          headerShown: true,
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.primary,
          headerTitleStyle: {
            fontWeight: "bold",
          },
          drawerActiveTintColor: theme.colors.primary,
          drawerInactiveTintColor: theme.colors.textSecondary,
          drawerStyle: {
            backgroundColor: theme.colors.background,
            width: 280,
            paddingTop: 10,
          },
          drawerLabelStyle: {
            marginLeft: -10,
            fontSize: theme.typography.size.sm,
            fontWeight: "600",
          },
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: "Home",
            title: "VanRealm",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="explore"
          options={{
            drawerLabel: "Explore",
            title: "Explore Plants",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="compass-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="tours"
          options={{
            drawerLabel: "Guided Tours",
            title: "Guided Tours",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="map-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="bookmarks"
          options={{
            drawerLabel: "Bookmarks",
            title: "Your Bookmarks",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="bookmark-outline" size={size} color={color} />
            ),
          }}
        />
    </Drawer>
  );
}
