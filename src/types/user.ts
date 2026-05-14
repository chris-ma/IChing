export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  settings: {
    theme: "dark" | "light";
    language: "en" | "zh";
  };
}
