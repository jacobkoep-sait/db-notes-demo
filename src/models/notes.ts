import {
  DocumentData,
  QueryDocumentSnapshot,
  Timestamp,
} from "firebase/firestore";

// for our input from forms, when we create or update a note we only pass through these values
export type NoteInput = {
  title: string;
  body: string;
};

// a type for the full documents we get returned from firestore
export type NoteDoc = {
  title: string;
  body: string;
  ownerId: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

// a type for Notes to be used in ui code. We don't care about createdAt in the ui, so no need to include it in this type
export type Note = {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
};

// a type for note previews on the home page
export type NotePreview = {
  id: string;
  title: string;
  preview: string;
  updatedAt: number;
};

function timestampToMillis(value: Timestamp | null | undefined) {
  return value ? value.toMillis() : Date.now();
}

function makePreview(body: string) {
  const cleaned = body.trim().replace(/\s+/g, " ");
  if (cleaned.length <= 40) return cleaned;
  return `${cleaned.slice(0, 40)}...`;
}

export function noteFromDoc(
  doc:
    | QueryDocumentSnapshot<DocumentData>
    | { id: string; data: () => DocumentData },
): Note {
  const data = doc.data() as NoteDoc;

  return {
    id: doc.id,
    title: data.title,
    body: data.body,
    updatedAt: timestampToMillis(data.updatedAt),
  };
}

export function notePreviewFromDoc(
  doc:
    | QueryDocumentSnapshot<DocumentData>
    | { id: string; data: () => DocumentData },
): NotePreview {
  const data = doc.data() as NoteDoc;

  return {
    id: doc.id,
    title: data.title,
    preview: makePreview(data.body),
    updatedAt: timestampToMillis(data.updatedAt),
  };
}
