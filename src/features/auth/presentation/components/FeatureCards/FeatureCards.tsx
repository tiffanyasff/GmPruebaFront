import Text from "@/src/shared/components/atoms/Text/Text";
import React from "react";
import { View } from "react-native";
import { styles } from "./FeatureCards.styles";

export default function FeatureCards() {
  return (
    <View style={styles.container}>
      <Feature emoji="🏌️" text="Reservar Tee Times" />
      <Feature emoji="🤝" text="Encuentra GolfMates" />
      <Feature emoji="🏆" text="Únete a partidas" />
    </View>
  );
}

function Feature({ emoji, text }: any) {
  return (
    <View style={styles.card}>
      <Text variant="emoji">{emoji}</Text>
      <Text variant="caption">{text}</Text>
    </View>
  );
}
