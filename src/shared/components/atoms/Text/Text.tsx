import React from "react";
import { Text as RNText } from "react-native";
import { styles } from "./Text.styles";

type Variant = keyof typeof styles;

interface TextProps {
  children: React.ReactNode;
  variant?: Variant;
}

export default function Text({ children, variant = "body" }: TextProps) {
  return <RNText style={styles[variant]}>{children}</RNText>;
}
