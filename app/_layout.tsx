import { Stack, Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: "Home", headerShown: false }}
      />
      <Tabs.Screen
        name="login"
        options={{ title: "Home", headerShown: false }}
      />
      <Tabs.Screen
        name="register"
        options={{ title: "Home", headerShown: false }}
      />
    </Tabs>
  );
}
