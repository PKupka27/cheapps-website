import { redirect } from "next/navigation";

// Middleware handles locale detection, this is a server-side fallback
export default function RootPage() {
  redirect("/cs");
}
