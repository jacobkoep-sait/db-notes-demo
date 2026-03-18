import { useAuth } from "@/src/context/AuthContext";
import { Redirect } from "expo-router";

export default function Index() {
  const { user } = useAuth();

  if (!user) return <Redirect href="/(auth)/login" />;
  return <Redirect href="/(app)/notes" />;
}
