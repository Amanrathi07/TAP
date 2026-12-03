import Feather from "@expo/vector-icons/Feather";
import { Pressable, TextInput, View } from "react-native";
import { colors, fonts } from "@/theme/tokens";

export function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <View className="mx-5 h-11 flex-row items-center gap-2 rounded-control border border-rule bg-sheet px-3">
      <Feather name="search" size={16} color={colors.muted} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        autoCorrect={false}
        style={{ flex: 1, fontFamily: fonts.sans, fontSize: 15, color: colors.ink, height: "100%" }}
        accessibilityLabel={placeholder}
      />
      {value ? (
        <Pressable onPress={() => onChange("")} hitSlop={10} accessibilityLabel="Clear search">
          <Feather name="x" size={16} color={colors.muted} />
        </Pressable>
      ) : null}
    </View>
  );
}

/** Horizontal, scrollable single-select filter row. */
export { FilterRow } from "./FilterRow";
