// A reuable note form component we can use both for creating and editing notes
import { Formik } from "formik";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import * as Yup from "yup";

export type NoteFormValues = {
  title: string;
  body: string;
};

const NoteSchema = Yup.object({
  title: Yup.string().min(2, "Min 2 characters").required("Title is required"),
  body: Yup.string().min(2, "Min 2 characters").required("Body is required"),
});

type NoteFormProps = {
  initialValues: NoteFormValues;
  submitLabel: string;
  onSubmit: (values: NoteFormValues) => Promise<void>;
  onCancel: () => void;
};

export function NoteForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: NoteFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={NoteSchema}
      onSubmit={async (values, helpers) => {
        setServerError(null);
        try {
          await onSubmit(values);
        } catch (e: any) {
          const msg =
            e?.response?.data?.message ??
            (e?.message ? String(e.message) : "Request failed");
          setServerError(msg);
        } finally {
          helpers.setSubmitting(false);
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
            <Text>Title</Text>
            <TextInput
              value={values.title}
              onChangeText={handleChange("title")}
              onBlur={handleBlur("title")}
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 10,
                borderRadius: 8,
              }}
            />
            {!!touched.title && !!errors.title && (
              <Text style={{ color: "crimson" }}>{errors.title}</Text>
            )}
          </View>

          <View style={{ gap: 6 }}>
            <Text>Body</Text>
            <TextInput
              value={values.body}
              onChangeText={handleChange("body")}
              onBlur={handleBlur("body")}
              multiline
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 10,
                borderRadius: 8,
                minHeight: 140,
                textAlignVertical: "top",
              }}
            />
            {!!touched.body && !!errors.body && (
              <Text style={{ color: "crimson" }}>{errors.body}</Text>
            )}
          </View>

          {!!serverError && (
            <Text style={{ color: "crimson" }}>{serverError}</Text>
          )}

          <Button
            title={isSubmitting ? "Saving..." : submitLabel}
            onPress={() => handleSubmit()}
          />
          <Button title="Cancel" onPress={onCancel} />
        </View>
      )}
    </Formik>
  );
}
