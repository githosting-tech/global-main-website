"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const emptySubscribe = () => () => {};

const modalScrollCss = `
.admin-modal-scroll::-webkit-scrollbar { width: 7px; height: 7px; }
.admin-modal-scroll::-webkit-scrollbar-track { background: transparent; }
.admin-modal-scroll::-webkit-scrollbar-thumb {
  background: rgba(56, 189, 248, 0.35);
  border-radius: 9999px;
}
.admin-modal-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(56, 189, 248, 0.6);
}
@keyframes bgx-modal-pop {
  from { opacity: 0; transform: scale(0.96) translateY(8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.bgx-modal-pop { animation: bgx-modal-pop 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
`;

export default function AdminModalPortal({
  open = true,
  onClose,
  zClass = "z-[100]",
  children,
}) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open || !isClient) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape" && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, isClient, onClose]);

  if (!open || !isClient) return null;

  return createPortal(
    <div
      className={`fixed inset-0 ${zClass} flex items-center justify-center bg-slate-950/75 p-3 sm:p-6 backdrop-blur-md`}
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <style>{modalScrollCss}</style>
      {children}
    </div>,
    document.body
  );
}
