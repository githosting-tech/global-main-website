import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function AdminEnquiriesRedirectPage() {
  redirect("/admin/student-verification");
}
