// import { redirect } from "next/navigation";
// import { getAdminSession, needsInitialSetup } from "@/lib/admin/auth";
// import LoginClient from "@/components/admin/LoginClient";

// export const dynamic = "force-dynamic";

// export default async function LoginPage({ searchParams }) {
//   const session = await getAdminSession();
//   if (session) {
//     redirect("/admin");
//   }

//   const params = await searchParams;
//   const nextPath = typeof params?.next === "string" ? params.next : "/admin";
//   const setupRequired = needsInitialSetup();

//   return <LoginClient needsSetup={setupRequired} nextPath={nextPath} />;
// }




import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  notFound();
}
