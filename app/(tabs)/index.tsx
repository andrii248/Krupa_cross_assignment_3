import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AuthInput from "../../components/AuthInput";
import LogoHeader from "../../components/LogoHeader";
import OrDivider from "../../components/OrDivider";
import PrimaryButton from "../../components/PrimaryButton";
import SocialButtonRow from "../../components/SocialButtonRow";
import TextLink from "../../components/TextLink";

export default function LoginScreen() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <LogoHeader />

        <Text style={styles.welcome}>Welcome!</Text>

        <AuthInput
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
        />
        <AuthInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.forgotRow}>
          <TextLink
            text="Forgot password?"
            onPress={() => console.log("Forgot password")}
          />
        </View>

        <PrimaryButton
          title="Login"
          onPress={() => console.log("Login pressed")}
        />

        <View style={styles.registerRow}>
          <Text style={styles.muted}>Not a member? </Text>
          <TextLink
            text="Register now"
            onPress={() => console.log("Register")}
          />
        </View>

        <OrDivider />
        <SocialButtonRow
          onPressGoogle={() => console.log("Google")}
          onPressApple={() => console.log("Apple")}
          onPressFacebook={() => console.log("Facebook")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const BG_COLOR = "#FFFFFF";
const MUTED_TEXT = "#999999";

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  container: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  welcome: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 24,
    color: "#000",
  },
  forgotRow: {
    alignSelf: "flex-start",
    marginTop: 4,
    marginBottom: 12,
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  muted: {
    color: MUTED_TEXT,
    fontSize: 14,
  },
});
