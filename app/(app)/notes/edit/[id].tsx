import { NoteForm } from "@/src/components/NoteForm";
import { getNoteById, updateNote } from "@/src/repositories/notesRepository";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function EditNoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [initialValues, setInitialValues] = useState<{
    title: string;
    body: string;
  } | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const note = await getNoteById(id);
        if (!note) throw new Error("Not found");

        setInitialValues({
          title: note.title,
          body: note.body,
        });
      } catch {
        setInitialValues(null);
      } finally {
        setLoading(false);
      }
    }

    if (id) load();
  }, [id]);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!initialValues) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Note not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>Edit Note</Text>

      <NoteForm
        initialValues={initialValues}
        submitLabel="Save"
        onCancel={() => router.back()}
        onSubmit={async (values) => {
          await updateNote(id, values);
          router.back();
        }}
      />
    </View>
  );
}
