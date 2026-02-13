import { useState } from "react";
import { Alert } from "react-native";

export function useAuth() {
  const [isEmailMode, setIsEmailMode] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);

  const signInWithGoogle = async () => {
    Alert.alert("Google Sign In");
  };

  const signInWithEmail = async (email: string, password: string) => {
    Alert.alert("Login", email);
  };

  const signUpWithEmail = async (email: string, password: string) => {
    Alert.alert("Register", email);
  };

  return {
    isEmailMode,
    isSignUp,
    loading,
    setIsEmailMode,
    setIsSignUp,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
  };
}
