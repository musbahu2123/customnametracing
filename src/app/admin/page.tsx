// src/app/admin/page.tsx
import { redirect } from "next/navigation";

export const instant = false;

export default function AdminRootPage() {
  redirect("/admin/dashboard");
}