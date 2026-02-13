import Text from "@/src/shared/components/atoms/Text/Text";
import React, { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { useAuth } from "../../hooks/useAuth";
import { styles } from "./EmailForm.styles";

export default function EmailForm() {
  const {
    signInWithEmail,
    signUpWithEmail,
    isSignUp,
    setIsSignUp,
    setIsEmailMode,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (isSignUp) signUpWithEmail(email, password);
    else signInWithEmail(email, password);
  };

  return (
    <View style={styles.container}>
      <Text variant="title">
        {isSignUp ? "Crear cuenta" : "Iniciar sesión"}
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#aaa"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <Pressable style={styles.submitBtn} onPress={handleSubmit}>
        <Text variant="button">{isSignUp ? "Registrarme" : "Ingresar"}</Text>
      </Pressable>

      <Pressable onPress={() => setIsSignUp(!isSignUp)}>
        <Text variant="link">
          {isSignUp ? "Ya tengo cuenta" : "No tengo cuenta"}
        </Text>
      </Pressable>

      <Pressable onPress={() => setIsEmailMode(false)}>
        <Text variant="link">Volver</Text>
      </Pressable>
    </View>
  );
}
