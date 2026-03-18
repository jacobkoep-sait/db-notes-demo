import { useAuth } from "@/src/context/AuthContext";
import { NotePreview } from "@/src/models/notes";
import { listenToUserNotes } from "@/src/repositories/notesRepository";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotesListScreen() {
  const router = useRouter();
  const { logout, user } = useAuth();

  const [notes, setNotes] = useState<NotePreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = listenToUserNotes(
      user.uid,
      (nextNotes) => {
        // runs whenever the user's notes change in any way
        setNotes(nextNotes);
        setError(null);
        setLoading(false);
      },
      () => {
        setError("Error loading notes");
        setLoading(false);
      },
    );

    // we return unsubscribe so that when our component is unmounted (which here happens when the user logs out),
    // we aren't still listening to updates for the last logged in user (which would waste a bunch of resources)
    return unsubscribe;
  }, [user]);

  return (
    <SafeAreaView style={{ flex: 1, padding: 16, gap: 12 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "700" }}>
          {user?.email ?? "Notes"}
        </Text>
        <Button
          title="Logout"
          onPress={() => {
            logout();
          }}
        />
      </View>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <Button
          title="New Note"
          onPress={() => router.push("/(app)/notes/new")}
        />
      </View>

      {loading ? (
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <ActivityIndicator />
        </View>
      ) : error ? (
        <Text style={{ color: "crimson" }}>{error}</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 10, paddingVertical: 6 }}
          renderItem={({ item }) => {
            return (
              <Pressable
                onPress={() => router.push(`/(app)/notes/${item.id}`)}
                style={{
                  borderWidth: 1,
                  borderColor: "#ddd",
                  borderRadius: 10,
                  padding: 12,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: "700" }}>
                  {item.title}
                </Text>
                <Text style={{ color: "#555", marginTop: 4 }}>
                  {item.preview}
                </Text>
                <Text style={{ color: "#888", marginTop: 6, fontSize: 12 }}>
                  Updated: {new Date(item.updatedAt).toLocaleString()}
                </Text>
              </Pressable>
            );
          }}
          ListEmptyComponent={
            <Text style={{ color: "#666" }}>
              No notes yet. Create your first note.
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}
