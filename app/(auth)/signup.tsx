import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

const AUTH_KEY = "userLoggedIn";

export default function SignupScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleCreateAccount = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      alert("Please complete all fields.");
      return;
    }

    try {
      // Temporary account creation.
      await AsyncStorage.setItem(AUTH_KEY, "true");

      router.replace("/(tabs)");
    } catch (error) {
      console.error(
        "Unable to create account:",
        error
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your account</Text>

      <Text style={styles.subtitle}>
        Join OnTheWay and start finding rides.
      </Text>

      <View style={styles.form}>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Preferred name"
          style={styles.input}
        />

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email address"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Create password"
          secureTextEntry
          style={styles.input}
        />

        <Pressable
          onPress={handleCreateAccount}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            Create Account
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.replace("/login")}
          style={styles.loginLink}
        >
          <Text style={styles.loginText}>
            Already have an account? Log in
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#FFFFFF",
  },

  title: {
    color: "#101828",
    fontSize: 30,
    fontWeight: "800",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 10,
    color: "#667085",
    fontSize: 16,
    textAlign: "center",
  },

  form: {
    width: "100%",
    maxWidth: 430,
    marginTop: 34,
    alignSelf: "center",
  },

  input: {
    height: 56,
    marginBottom: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 16,
    fontSize: 16,
  },

  button: {
    height: 56,
    marginTop: 6,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  loginLink: {
    marginTop: 22,
    paddingVertical: 10,
  },

  loginText: {
    color: "#2563EB",
    textAlign: "center",
    fontWeight: "700",
  },
});