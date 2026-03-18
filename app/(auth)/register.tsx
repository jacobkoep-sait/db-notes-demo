import { useAuth } from "@/src/context/AuthContext";
import { getFirebaseAuthErrorMessage } from "@/src/utils/firebaseAuthErrors";
import { Link } from "expo-router";
import { Formik } from "formik";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import * as Yup from "yup";

const RegisterSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(4, "Min 4 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
});

export default function RegisterScreen() {
  const { register } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, padding: 16, gap: 12, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "700", textAlign: "center" }}>
        Create Account
      </Text>

      <Formik
        initialValues={{ email: "", password: "", confirmPassword: "" }}
        validationSchema={RegisterSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setServerError(null);

          try {
            await register(values.email, values.password);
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
            <View style={{ gap: 6 }}>
              <Text>Confirm Password</Text>
              <TextInput
                value={values.confirmPassword}
                onChangeText={handleChange("confirmPassword")}
                onBlur={handleBlur("confirmPassword")}
                secureTextEntry
                style={{
                  borderWidth: 1,
                  borderColor: "#ccc",
                  padding: 10,
                  borderRadius: 8,
                }}
              />
              {!!touched.confirmPassword && !!errors.confirmPassword && (
                <Text style={{ color: "crimson" }}>
                  {errors.confirmPassword}
                </Text>
              )}
            </View>

            {!!serverError && (
              <Text style={{ color: "crimson" }}>{serverError}</Text>
            )}

            <Button
              title={isSubmitting ? "Creating account..." : "Register"}
              onPress={() => handleSubmit()}
            />

            <Link
              href="/(auth)/login"
              style={{ textAlign: "center", marginTop: 8 }}
            >
              Already have an account? Login
            </Link>
          </View>
        )}
      </Formik>
    </View>
  );
}
