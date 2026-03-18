import { NoteForm } from "@/src/components/NoteForm";
import { useAuth } from "@/src/context/AuthContext";
import { createNote } from "@/src/repositories/notesRepository";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

export default function NewNoteScreen() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>New Note</Text>

      <NoteForm
        initialValues={{ title: "", body: "" }}
        submitLabel="Create"
        onCancel={() => router.back()}
        onSubmit={async (values) => {
          if (!user) throw new Error("You must be logged in");

          const note = await createNote(
            {
              title: values.title,
              body: values.body,
            },
            user.uid,
          );

          router.replace(`/(app)/notes/${note.id}`);
        }}
      />
    </View>
  );
}
