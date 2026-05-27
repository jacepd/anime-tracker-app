import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ActivityIndicator, ScrollView
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { supabase } from "@/lib/supabase";

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const signUp = async () => {
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setError("");
    const { error: err } = await supabase.auth.signUp({ email, password });
    if (err) {
      setError(err.message);
    } else {
      setSuccess(true);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <SafeAreaView className="flex-1 bg-secondary items-center justify-center px-8">
        <Text className="text-4xl mb-4">🎉</Text>
        <Text className="text-text text-2xl font-heading text-center">Check your email!</Text>
        <Text className="text-subtle font-body text-center mt-2">
          We sent a confirmation link to {email}.
        </Text>
        <TouchableOpacity
          className="mt-8 bg-primary rounded-xl px-8 py-4"
          onPress={() => router.replace("/auth/login")}
        >
          <Text className="text-white font-heading text-base">Back to Login</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
          <View className="pt-12 mb-8">
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-accent font-bold">← Back</Text>
            </TouchableOpacity>
            <Text className="text-text text-3xl font-heading mt-6">Create Account</Text>
            <Text className="text-subtle font-body mt-1">
              Join thousands of anime fans.
            </Text>
          </View>

          <View className="gap-4">
            <Field label="Email" value={email} onChangeText={setEmail}
              keyboardType="email-address" placeholder="you@example.com" />
            <Field label="Password" value={password} onChangeText={setPassword}
              secureTextEntry placeholder="Min. 6 characters" />
            <Field label="Confirm Password" value={confirm} onChangeText={setConfirm}
              secureTextEntry placeholder="Repeat password" />

            {error ? (
              <Text className="text-red-400 text-sm font-body text-center">{error}</Text>
            ) : null}

            <TouchableOpacity
              className="bg-primary rounded-xl py-4 items-center mt-2"
              onPress={signUp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-heading text-lg">Create Account</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({
  label, value, onChangeText, placeholder, keyboardType, secureTextEntry,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  keyboardType?: any;
  secureTextEntry?: boolean;
}) {
  return (
    <View>
      <Text className="text-subtle text-sm font-body mb-2">{label}</Text>
      <TextInput
        className="bg-surface text-text rounded-xl px-4 py-4 font-body"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize="none"
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}
