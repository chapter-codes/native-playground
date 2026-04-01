import WelcomBack from "@/components/WelcomBack";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <StatusBar hidden={true} />
      <WelcomBack />
    </View>
  );
}
