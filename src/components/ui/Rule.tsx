import { View } from "react-native";

export function Rule({ className = "" }: { className?: string }) {
  return <View className={`h-px bg-rule ${className}`} />;
}
