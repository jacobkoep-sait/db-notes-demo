export function getFirebaseAuthErrorMessage(error: any) {
  const code = error?.code;

  switch (code) {
    case "auth/invalid-email":
      return "Invalid email address";
    case "auth/missing-password":
      return "Password is required";
    case "auth/invalid-credential":
      return "Invalid email or password";
    case "auth/email-already-in-use":
      return "That email is already in use";
    case "auth/weak-password":
      return "Password is too weak";
    case "auth/network-request-failed":
      return "Network error. Please try again";
    default:
      return error?.message ? String(error.message) : "Something went wrong";
  }
}
