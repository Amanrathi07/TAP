import type { ReactNode } from "react";
import { ScrollView, View, type ScrollViewProps } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

type Props = {
  children: ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  footer?: ReactNode;
  contentContainerStyle?: ScrollViewProps["contentContainerStyle"];
  refreshControl?: ScrollViewProps["refreshControl"];
};

export function Screen({ children, scroll, edges = ["top"], footer, contentContainerStyle, refreshControl }: Props) {
  return (
    <SafeAreaView edges={edges} className="flex-1 bg-paper">
      {scroll ? (
        <ScrollView
          className="flex-1"
          contentContainerStyle={[{ paddingBottom: 40 }, contentContainerStyle]}
          keyboardShouldPersistTaps="handled"
          refreshControl={refreshControl}
        >
          {children}
        </ScrollView>
      ) : (
        <View className="flex-1">{children}</View>
      )}
      {footer ? <View className="border-t border-rule bg-paper px-5 pb-2 pt-3">{footer}</View> : null}
    </SafeAreaView>
  );
}
