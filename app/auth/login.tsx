import EmailForm from "@/src/features/auth/presentation/components/EmailForm/EmailForm";
import FeatureCards from "@/src/features/auth/presentation/components/FeatureCards/FeatureCards";
import LoginButton from "@/src/features/auth/presentation/components/LoginButton/LoginButton";
import { useAuth } from "@/src/features/auth/presentation/hooks/useAuth";
import React from "react";
import { ImageBackground, View } from "react-native";
import { styles } from "./login.styles";

export default function LoginScreen() {
  const { isEmailMode } = useAuth();

  return (
    <ImageBackground
      source={require("../../assets/images/auth-mosaic-4.png")}
      style={styles.container}
    >
      <View style={styles.overlay} />

      <View style={styles.content}>
        <ImageBackground
          source={require("../../assets/images/golfmates-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {!isEmailMode ? (
          <>
            <FeatureCards />
            <LoginButton />
          </>
        ) : (
          <EmailForm />
        )}
      </View>
    </ImageBackground>
  );
}
