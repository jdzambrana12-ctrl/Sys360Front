
import { redirect } from "next/navigation";

export default function Home() {
  // Redirección directa al dashboard para proporcionar acceso inmediato como se solicitó
  redirect("/dashboard");
}
