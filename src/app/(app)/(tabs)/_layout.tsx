import { Tabs } from "expo-router/js-tabs";
import { TabBar } from "@/components/navigation/TabBar";
import { colors } from "@/theme/tokens";

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.paper } }}
    >
      <Tabs.Screen name="index" options={{ title: "Calls" }} />
      <Tabs.Screen name="talent" options={{ title: "Talent" }} />
      <Tabs.Screen name="academy" options={{ title: "Academy" }} />
      <Tabs.Screen name="me" options={{ title: "Me" }} />
    </Tabs>
  );
}
