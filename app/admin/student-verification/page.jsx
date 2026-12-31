import { getCollectionItems } from "@/lib/admin/dbStore";
import StudentVerificationClient from "@/components/admin/StudentVerificationClient";

export const dynamic = "force-dynamic";

export default async function AdminStudentVerificationPage() {
  const verifications = await getCollectionItems("studentVerification");
  const degreeTypes = Array.from(
    new Set([
      ...verifications.map((v) => v.degreeType).filter(Boolean),
      "btech",
      "mtech",
      "mba",
      "diploma",
    ])
  );

  return (
    <StudentVerificationClient
      initialItems={verifications}
      degreeTypes={degreeTypes}
    />
  );
}
