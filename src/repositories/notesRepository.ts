import { db } from "@/src/config/firebase";
import {
    Note,
    noteFromDoc,
    NoteInput,
    NotePreview,
    notePreviewFromDoc,
} from "@/src/models/notes";
import {
    addDoc,
    collection,
    doc,
    getDoc,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
    where,
} from "firebase/firestore";

const notesCollection = collection(db, "notes");

export function listenToUserNotes(
  ownerId: string,
  onNotes: (notes: NotePreview[]) => void,
  onError?: (error: Error) => void,
) {
  const notesQuery = query(
    notesCollection,
    where("ownerId", "==", ownerId),
    orderBy("updatedAt", "desc"),
  );

  return onSnapshot(
    notesQuery,
    (snapshot) => {
      onNotes(snapshot.docs.map(notePreviewFromDoc));
    },
    (error) => {
      onError?.(error);
    },
  );
}

export async function getNoteById(id: string): Promise<Note | null> {
  const noteRef = doc(db, "notes", id);
  const snapshot = await getDoc(noteRef);

  if (!snapshot.exists()) return null;

  return noteFromDoc(snapshot);
}

export async function createNote(
  input: NoteInput,
  ownerId: string,
): Promise<Note> {
  const trimmedTitle = input.title.trim();
  const trimmedBody = input.body.trim();

  const noteToCreate = {
    title: trimmedTitle,
    body: trimmedBody,
    ownerId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const createdRef = await addDoc(notesCollection, noteToCreate);

  const createdSnap = await getDoc(createdRef);

  if (!createdSnap.exists()) {
    throw new Error("Failed to load created note");
  }

  return noteFromDoc(createdSnap);
}

export async function updateNote(id: string, input: NoteInput): Promise<Note> {
  const noteRef = doc(db, "notes", id);

  await updateDoc(noteRef, {
    title: input.title.trim(),
    body: input.body.trim(),
    updatedAt: serverTimestamp(),
  });

  const updatedSnap = await getDoc(noteRef);

  if (!updatedSnap.exists()) {
    throw new Error("Updated note not found");
  }

  return noteFromDoc(updatedSnap);
}
