import { router } from "expo-router";
import { View } from "react-native";
import { Button, LogoTile, Rule, Screen, Text } from "@/components/ui";
import { PILLAR_LABEL, PILLAR_ROLE, PILLARS } from "@/constants/options";
import { fonts } from "@/theme/tokens";

const PILLAR_COPY: Record<(typeof PILLARS)[number], string> = {
  dhillon: "Film and music production, casting networks, auditions and artist selection.",
  nbfi: "Acting, filmmaking and technical courses, grooming, portfolios and audition prep.",
  stage_to_screen: "Theatre, stage performance and a community of working artists.",
};

export default function Welcome() {
  return (
    <Screen
      scroll
      edges={["top", "bottom"]}
      footer={
        <View className="gap-2">
          <Button label="Create your profile" arrow onPress={() => router.push("/sign-up")} />
          <Button label="I already have an account" variant="ghost" onPress={() => router.push("/sign-in")} />
        </View>
      }
    >
      <View className="flex-row items-center gap-3 px-5 pt-6">
        <LogoTile size={44} />
        <View>
          <Text variant="strong">TAP</Text>
          <Text variant="label">Talent Access Platform</Text>
        </View>
      </View>

      <View className="px-5 pb-8 pt-14">
        <Text variant="display">Talent meets</Text>
        <Text variant="display" className="text-tally" style={{ fontFamily: fonts.displayItalic }}>
          opportunity.
        </Text>
        <Text variant="body" className="mt-5 text-ink-soft">
          Build a casting-ready profile, apply to film, OTT, music, theatre and modelling calls, and train with the
          people who run them.
        </Text>
      </View>

      <View className="px-5">
        <Text variant="label" className="mb-3">
          Backed by three houses
        </Text>
        <Rule />
        {PILLARS.map((p, i) => (
          <View key={p} className="flex-row gap-4 border-b border-rule py-4">
            <Text variant="label" className="w-6 pt-1 text-ink">
              {String(i + 1).padStart(2, "0")}
            </Text>
            <View className="flex-1 gap-1">
              <Text variant="strong">{PILLAR_LABEL[p]}</Text>
              <Text variant="label">{PILLAR_ROLE[p]}</Text>
              <Text variant="small" className="mt-1">
                {PILLAR_COPY[p]}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}
