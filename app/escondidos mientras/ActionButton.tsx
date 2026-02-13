import { LucideIcon } from "lucide-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";

import styles from "./actionButton.styles";

interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  //   onPress: () => void;
  variant?: "default" | "primary";
}

export function ActionButton({
  icon: Icon,
  label,
  //   onPress,
  variant = "default",
}: ActionButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <Pressable>
      <View style={[styles.container, isPrimary && styles.primaryContainer]}>
        <Icon
          size={24}
          strokeWidth={1.5}
          color={isPrimary ? "#ffffff" : "#050505"}
        />

        <Text style={[styles.label, isPrimary && styles.primaryLabel]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
