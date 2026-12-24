
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function AlumniPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#06142f]/80 p-3 sm:p-6"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close Alumni Meet popup"
          className="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#06142f] text-3xl leading-none text-white shadow-xl transition hover:bg-red-700 sm:-right-4 sm:-top-4"
        >
          &times;
        </button>

        <a
          href="https://forms.gle/9vA6tsYCPZV4HUDC6"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Register for Alumni Meet 2027"
          className="block overflow-hidden rounded-lg shadow-2xl"
        >
          <Image
  src="/images/alumni-meet-2027.webp"
  alt="Baderia Global Alumni Meet 2027"
  width={1536}
  height={1024}
  priority
  unoptimized
  className="h-auto max-h-[88vh] w-full object-contain"
/>
        </a>
      </div>
    </div>
  );
}








// hdfregregtr




// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";

// const STORAGE_KEY = "alumni-meet-2027-dismissed";

// export default function AlumniPopup() {
//   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     const dismissed = localStorage.getItem(STORAGE_KEY);

//     if (!dismissed) {
//       setIsOpen(true);
//     }
//   }, []);

//   useEffect(() => {
//     if (!isOpen) return;

//     const handleEscape = (e) => {
//       if (e.key === "Escape") handleClose();
//     };

//     document.addEventListener("keydown", handleEscape);
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.removeEventListener("keydown", handleEscape);
//       document.body.style.overflow = "";
//     };
//   }, [isOpen]);

//   const handleClose = () => {
//     localStorage.setItem(STORAGE_KEY, "true");
//     setIsOpen(false);
//   };

//   const handleRegister = () => {
//     localStorage.setItem(STORAGE_KEY, "true");
//     setIsOpen(false);
//   };

//   if (!isOpen) return null;

//   return (
//     <div
//       className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#06142f]/80 p-3 sm:p-6"
//       onClick={handleClose}
//     >
//       <div
//         className="relative w-full max-w-5xl"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           type="button"
//           onClick={handleClose}
//           aria-label="Close Alumni Meet popup"
//           className="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#06142f] text-3xl leading-none text-white shadow-xl hover:bg-red-700 sm:-right-4 sm:-top-4"
//         >
//           &times;
//         </button>

//         <a
//           href="https://forms.gle/9vA6tsYCPZV4HUDC6"
//           target="_blank"
//           rel="noopener noreferrer"
//           onClick={handleRegister}
//           aria-label="Register for Alumni Meet 2027"
//           className="block overflow-hidden rounded-lg shadow-2xl"
//         >
//           <Image
//             src="/images/alumni-meet-2027.webp"
//             alt="Baderia Global Alumni Meet 2027"
//             width={1536}
//             height={1024}
//             priority
//             unoptimized
//             className="h-auto max-h-[88vh] w-full object-contain"
//           />
//         </a>
//       </div>
//     </div>
//   );
// }

