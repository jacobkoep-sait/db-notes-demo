import { Note } from "@/src/models/notes";
import { getNoteById } from "@/src/repositories/notesRepository";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Button, Text, View } from "react-native";

export default function NoteDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    // useCallback gives a stable reference to the function so it isn't recreated on every render
    // if it was recreated every render, useFocusEffect would cause it to run over and over again in a loop because useFocusEffect runs both
    // when the focus of the component changes, and when the callback function passed to it changes
    useCallback(() => {
      let isActive = true;

      async function load() {
        try {
          setLoading(true);
          const result = await getNoteById(id);

          if (!isActive) return;

          setNote(result);
          setError(null);
        } catch {
          if (!isActive) return;
          setError("Failed to load note");
        } finally {
          if (!isActive) return;
          setLoading(false);
        }
      }

      if (id) {
        load();
      }

      return () => {
        isActive = false;
      };
    }, [id]),
  );

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      {loading ? (
        <ActivityIndicator />
      ) : error ? (
        <Text style={{ color: "crimson" }}>{error}</Text>
      ) : !note ? (
        <Text>Note not found</Text>
      ) : (
        <>
          <Text style={{ fontSize: 20, fontWeight: "700" }}>{note.title}</Text>

          <Text style={{ color: "#666" }}>
            Updated: {new Date(note.updatedAt).toLocaleString()}
          </Text>

          <Text style={{ marginTop: 12 }}>{note.body}</Text>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
            <Button
              title="Edit"
              onPress={() => router.push(`/(app)/notes/edit/${note.id}`)}
            />
            <Button title="Back" onPress={() => router.back()} />
          </View>
        </>
      )}
    </View>
  );
}
