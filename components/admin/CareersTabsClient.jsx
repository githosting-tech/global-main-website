"use client";

import { useState } from "react";
import CareerApplicationsClient from "./CareerApplicationsClient";
import CollectionModuleClient from "./CollectionModuleClient";
import { useAdmin } from "./AdminThemeContext";

export default function CareersTabsClient({
  applications = [],
  positions = [],
  openingsTab,
}) {
  const [activeKey, setActiveKey] = useState("career-applications");
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <div className="space-y-5">
      <div
        className={`inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 ${
          isDark
            ? "border-cyan-400/20 bg-[#08162B]/90"
            : "border-slate-200 bg-white shadow-xs"
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveKey("career-applications")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeKey === "career-applications"
              ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md"
              : isDark
              ? "text-slate-400 hover:bg-white/5 hover:text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          Career Applications ({applications.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveKey("career-openings")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeKey === "career-openings"
              ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md"
              : isDark
              ? "text-slate-400 hover:bg-white/5 hover:text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          {openingsTab.label} ({openingsTab.count})
        </button>
      </div>

      {activeKey === "career-applications" ? (
        <CareerApplicationsClient
          initialItems={applications}
          positions={positions}
        />
      ) : (
        <CollectionModuleClient
          key="career-openings"
          collection={openingsTab.collection}
          title={openingsTab.title}
          subtitle={openingsTab.subtitle}
          initialItems={openingsTab.initialItems}
          columns={openingsTab.columns}
          searchKeys={openingsTab.searchKeys}
          filters={openingsTab.filters}
          formFields={openingsTab.formFields}
          addButtonLabel={openingsTab.addButtonLabel}
          emptyMessage={openingsTab.emptyMessage}
          noticeBanner={openingsTab.noticeBanner}
        />
      )}
    </div>
  );
}
