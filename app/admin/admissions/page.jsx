import { getCollectionItems, parseSeatCount } from "@/lib/admin/dbStore";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default async function AdminAdmissionsPage() {
  const [admissions, courses] = await Promise.all([
    getCollectionItems("admissions"),
    getCollectionItems("courses"),
  ]);
  const totalSeats = courses.reduce((sum, c) => sum + parseSeatCount(c.intake), 0);

  return (
    <CollectionModuleClient
      collection="admissions"
      title="Admissions Management"
      subtitle={`DTE Code 0188 • ${courses.length} active programs with ${totalSeats} approved seats • Live MySQL applications.`}
      initialItems={admissions}
      addButtonLabel="Log Application"
      emptyMessage="No admission applications found in MySQL yet."
      noticeBanner={
        <span>
          <strong>Live Database Sync:</strong> Applications submitted through{" "}
          <code>/admissions/apply</code> are saved directly in MySQL and appear
          here automatically.
        </span>
      }
      searchKeys={["applicationNo", "applicantName", "course", "phone", "email", "category", "status"]}
      filters={[
        {
          key: "status",
          label: "Status",
          options: ["New", "Submitted", "Document Verification", "Shortlisted", "Admitted", "Withdrawn"],
        },
      ]}
      columns={[
        { key: "applicantName", label: "Applicant", subKey: "fatherName" },
        { key: "course", label: "Preferred Course" },
        { key: "phone", label: "Phone", subKey: "email" },
        { key: "category", label: "Category" },
        { key: "status", label: "Status", type: "badge", tone: "cyan" },
      ]}
      formFields={[
        { name: "applicantName", label: "Applicant Full Name", required: true },
        { name: "fatherName", label: "Father's Name" },
        { name: "phone", label: "Phone Number", required: true },
        { name: "email", label: "Email Address", type: "email" },
        {
          name: "course",
          label: "Preferred Course",
          type: "select",
          required: true,
          options: courses.map((c) => c.name),
        },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: ["General (UR)", "OBC (Non-Creamy Layer)", "OBC", "Scheduled Caste (SC)", "Scheduled Tribe (ST)", "EWS"],
        },
        { name: "qualifyingExam", label: "Qualifying Exam", placeholder: "e.g. Class 12th (PCM)" },
        { name: "percentage", label: "Percentage", placeholder: "e.g. 82%" },
        { name: "city", label: "City / District", placeholder: "e.g. Jabalpur" },
        {
          name: "status",
          label: "Application Status",
          type: "select",
          defaultValue: "New",
          options: ["New", "Submitted", "Document Verification", "Shortlisted", "Admitted", "Withdrawn"],
        },
        { name: "message", label: "Counseling Notes / Message", type: "textarea", fullWidth: true },
      ]}
    />
  );
}
