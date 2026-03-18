import { useAuth } from "@/src/context/AuthContext";
import { getFirebaseAuthErrorMessage } from "@/src/utils/firebaseAuthErrors";
import { Link } from "expo-router";
import { Formik } from "formik";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import * as Yup from "yup";

const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Min 6 characters")
    .required("Password is required"),
});

export default function LoginScreen() {
  const { login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, padding: 16, gap: 12, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "700", textAlign: "center" }}>
        Notes
      </Text>

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={LoginSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setServerError(null);

          try {
            await login(values.email, values.password);
          } catch (error) {
            setServerError(getFirebaseAuthErrorMessage(error));
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
        }) => (
          <View style={{ gap: 10 }}>
            <View style={{ gap: 6 }}>
              <Text>Email</Text>
              <TextInput
                value={values.email}
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
                autoCapitalize="none"
                keyboardType="email-address"
                style={{
                  borderWidth: 1,
                  borderColor: "#ccc",
                  padding: 10,
                  borderRadius: 8,
                }}
              />
              {!!touched.email && !!errors.email && (
                <Text style={{ color: "crimson" }}>{errors.email}</Text>
              )}
            </View>

            <View style={{ gap: 6 }}>
              <Text>Password</Text>
              <TextInput
                value={values.password}
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                secureTextEntry
                style={{
                  borderWidth: 1,
                  borderColor: "#ccc",
                  padding: 10,
                  borderRadius: 8,
                }}
              />
              {!!touched.password && !!errors.password && (
                <Text style={{ color: "crimson" }}>{errors.password}</Text>
              )}
            </View>

            {!!serverError && (
              <Text style={{ color: "crimson" }}>{serverError}</Text>
            )}

            <Button
              title={isSubmitting ? "Logging in..." : "Login"}
              onPress={() => handleSubmit()}
            />

            <Link
              href="/(auth)/register"
              style={{ textAlign: "center", marginTop: 8 }}
            >
              Need an account? Register
            </Link>
          </View>
        )}
      </Formik>
    </View>
  );
}
