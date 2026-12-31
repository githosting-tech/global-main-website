import { getCollectionItems } from "@/lib/admin/dbStore";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default async function AdminFacultyPage() {
  const [faculty, departments] = await Promise.all([
    getCollectionItems("faculty"),
    getCollectionItems("departments"),
  ]);
  const deptNames = Array.from(
    new Set([
      ...faculty.map((f) => f.departmentName).filter(Boolean),
      ...departments.map((d) => d.shortName || d.name).filter(Boolean),
      "Training & Placement Cell",
    ])
  );
  const deptOptions = departments.map((d) => d.id);
  const types = Array.from(new Set(faculty.map((f) => f.type).filter(Boolean)));

  return (
    <CollectionModuleClient
      collection="faculty"
      title="Faculty & Placement Mentors"
      subtitle="Manage departmental faculty (departmentsdata) and Training & Placement team (teammembersdata) directly in MySQL."
      initialItems={faculty}
      addButtonLabel="Add Faculty Member"
      searchKeys={["name", "role", "specialization", "departmentName", "email"]}
      filters={[
        { key: "departmentName", label: "Department", options: deptNames },
        { key: "type", label: "Wing", options: types },
      ]}
      columns={[
        { key: "name", label: "Faculty Name", subKey: "specialization" },
        { key: "role", label: "Designation / Role" },
        { key: "departmentName", label: "Department", type: "badge", tone: "blue" },
        { key: "experience", label: "Experience" },
        { key: "type", label: "Wing", type: "badge", tone: "cyan" },
      ]}
      formFields={[
        { name: "name", label: "Full Name", required: true },
        { name: "role", label: "Designation / Role", required: true },
        {
          name: "departmentId",
          label: "Department ID / Cell",
          type: "select",
          options: [...deptOptions, "placement-cell"],
        },
        {
          name: "type",
          label: "Faculty Wing",
          type: "select",
          defaultValue: "Academic Faculty",
          options: ["Academic Faculty", "Placement & Training Team"],
        },
        { name: "specialization", label: "Specialization / Qualifications", fullWidth: true },
        { name: "experience", label: "Teaching / Industry Experience" },
        { name: "email", label: "Institutional Email", type: "email" },
        { name: "phone", label: "Contact Number" },
        {
          name: "photo",
          label: "Faculty / Mentor Photograph",
          type: "image-upload",
          folder: "faculty",
        },
      ]}
    />
  );
}
