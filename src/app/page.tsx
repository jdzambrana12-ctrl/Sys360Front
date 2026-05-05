
import { redirect } from "next/navigation";

export default function Home() {
  // Simple check for simulation. Real apps would use actual auth state.
  redirect("/login");
}
