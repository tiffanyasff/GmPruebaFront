import Text from "@/src/shared/components/atoms/Text/Text";
import React from "react";
import { ActivityIndicator, Pressable } from "react-native";
import { useAuth } from "../../hooks/useAuth";
import { styles } from "./LoginButton.styles";

export default function LoginButton() {
  const { signInWithGoogle, setIsEmailMode, loading } = useAuth();

  return (
    <>
      <Pressable style={styles.googleBtn} onPress={signInWithGoogle}>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <Text variant="button">Continuar con Google</Text>
        )}
      </Pressable>

      <Pressable style={styles.emailBtn} onPress={() => setIsEmailMode(true)}>
        <Text variant="buttonLight">Continuar con Email</Text>
      </Pressable>
    </>
  );
}
