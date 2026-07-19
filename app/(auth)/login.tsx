import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const AUTH_KEY = "userLoggedIn";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      setIsSubmitting(true);

      // Temporary development login.
      // Later this will call Supabase or your backend.
      await AsyncStorage.setItem(AUTH_KEY, "true");

      router.replace("/(tabs)");
    } catch (error) {
      console.error("Unable to log in:", error);
      alert("Unable to log in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Ionicons
          name="car-sport"
          size={34}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.brand}>
        OnThe<Text style={styles.brandAccent}>Way</Text>
      </Text>

      <Text style={styles.title}>Welcome back</Text>

      <Text style={styles.subtitle}>
        Log in to continue your journey.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email address</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor="#98A2B3"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          placeholderTextColor="#98A2B3"
          secureTextEntry
          style={styles.input}
        />

        <Pressable
          onPress={handleLogin}
          disabled={isSubmitting}
          style={({ pressed }) => [
            styles.loginButton,
            pressed && styles.pressed,
            isSubmitting && styles.disabled,
          ]}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.loginButtonText}>
              Log In
            </Text>
          )}
        </Pressable>

        <Pressable
          onPress={() => router.push("/signup")}
          style={styles.signupLink}
        >
          <Text style={styles.signupText}>
            Don&apos;t have an account?{" "}
            <Text style={styles.signupHighlight}>
              Create account
            </Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#FFFFFF",
  },

  logo: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
  },

  brand: {
    marginTop: 14,
    color: "#111827",
    fontSize: 27,
    fontWeight: "900",
  },

  brandAccent: {
    color: "#2563EB",
  },

  title: {
    marginTop: 32,
    color: "#101828",
    fontSize: 30,
    fontWeight: "800",
  },

  subtitle: {
    marginTop: 8,
    color: "#667085",
    fontSize: 16,
  },

  form: {
    width: "100%",
    maxWidth: 430,
    marginTop: 32,
  },

  label: {
    marginBottom: 8,
    color: "#344054",
    fontSize: 14,
    fontWeight: "700",
  },

  input: {
    height: 56,
    marginBottom: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 16,
    color: "#101828",
    fontSize: 16,
    backgroundColor: "#FFFFFF",
  },

  loginButton: {
    height: 56,
    marginTop: 6,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  signupLink: {
    marginTop: 22,
    paddingVertical: 8,
  },

  signupText: {
    color: "#667085",
    fontSize: 14,
    textAlign: "center",
  },

  signupHighlight: {
    color: "#2563EB",
    fontWeight: "800",
  },

  pressed: {
    opacity: 0.8,
  },

  disabled: {
    opacity: 0.6,
  },
});