export const MEDIA_RULES = {
  image: {
    label: "Image",
    maxBytes: 10 * 1024 * 1024, // 10 MB
    maxLabel: "10 MB",
    extensions: [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"],
    mimeTypes: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/avif",
    ],
    accept: ".jpg,.jpeg,.png,.webp,.gif,.avif,image/*",
  },
  document: {
    label: "Document",
    maxBytes: 25 * 1024 * 1024, // 25 MB
    maxLabel: "25 MB",
    extensions: [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".csv", ".txt"],
    mimeTypes: [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "text/csv",
      "text/plain",
    ],
    accept: ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt",
  },
  video: {
    label: "Video",
    maxBytes: 100 * 1024 * 1024, // 100 MB
    maxLabel: "100 MB",
    extensions: [".mp4", ".webm", ".ogg", ".mov"],
    mimeTypes: ["video/mp4", "video/webm", "video/ogg", "video/quicktime"],
    accept: ".mp4,.webm,.ogg,.mov,video/mp4,video/webm",
  },
};

export function getExtension(filename = "") {
  const idx = String(filename).lastIndexOf(".");
  return idx === -1 ? "" : String(filename).slice(idx).toLowerCase();
}

export function detectMediaType(filename = "", mimeType = "") {
  const ext = getExtension(filename);
  const mime = String(mimeType || "").toLowerCase();

  for (const [type, rule] of Object.entries(MEDIA_RULES)) {
    if (rule.extensions.includes(ext) || rule.mimeTypes.includes(mime)) {
      return type;
    }
  }
  return null;
}

export function validateMediaFile({ name, size, type }, expectedType = null) {
  const detected = detectMediaType(name, type);
  if (!detected) {
    return {
      valid: false,
      error: "Unsupported file format. Allowed: JPG, PNG, WEBP, GIF, AVIF, PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, CSV, TXT, MP4, WEBM.",
    };
  }

  if (expectedType && expectedType !== "any" && detected !== expectedType) {
    const rule = MEDIA_RULES[expectedType];
    return {
      valid: false,
      error: `Please upload a valid ${rule?.label?.toLowerCase() || expectedType} file (${rule?.extensions.join(", ")}).`,
    };
  }

  const rule = MEDIA_RULES[detected];
  const ext = getExtension(name);
  if (ext && !rule.extensions.includes(ext)) {
    return {
      valid: false,
      error: `File extension "${ext}" is not allowed for ${rule.label.toLowerCase()} uploads.`,
    };
  }

  if (!size || size <= 0) {
    return { valid: false, error: "File is empty." };
  }

  if (size > rule.maxBytes) {
    return {
      valid: false,
      error: `${rule.label} exceeds maximum size limit of ${rule.maxLabel}.`,
    };
  }

  return { valid: true, mediaType: detected, extension: ext };
}

export function formatFileSize(bytes = 0) {
  const n = Number(bytes || 0);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}
