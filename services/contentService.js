import api from "./api";

// Disable cross-request TTL caching so Admin Panel -> DB updates always reflect immediately
// on every page reload and navigation; inFlightRequests still deduplicates concurrent calls.
const CACHE_TTL_MS = 0;

// In-memory cache (API data ONLY — fallback data is never cached) & in-flight deduplication
const responseCache = new Map();
const inFlightRequests = new Map();

// Display order preservation so API SQL sorting does not alter existing UI order.
// Any newly added items from the backend are appended cleanly after known items.
const DEPARTMENTS_ORDER = [
  "computer-science",
  "civil-engineering",
  "mechanical-engineering",
  "electronics-communication",
  "mba",
  "applied-science",
];

const EVENTS_ORDER = [
  "global-garba",
  "umang-fest",
  "technova",
  "sports-meet",
  "blood-donation",
];

const FACILITIES_ORDER = [
  "library",
  "laboratories",
  "wifi-campus",
  "ncc",
  "sports",
  "cafeteria",
  "transport",
  "hostel",
];

const PROGRAMS_ORDER = [
  "cse",
  "aiml",
  "iot-cyber",
  "data-science",
  "civil",
  "mechanical",
  "ece",
  "mba",
  "mba-hospital",
  "mtech-cse",
  "mtech-structural",
  "mtech-data-science",
  "mtech-embedded-systems",
  "polytechnic-cs",
  "polytechnic-mechanical",
];

function preserveOrder(items, orderIds) {
  if (!Array.isArray(items)) return [];
  const orderMap = new Map(orderIds.map((id, idx) => [id, idx]));
  return [...items].sort((a, b) => {
    const aIdx = orderMap.has(a?.id) ? orderMap.get(a.id) : Number.MAX_SAFE_INTEGER;
    const bIdx = orderMap.has(b?.id) ? orderMap.get(b.id) : Number.MAX_SAFE_INTEGER;
    return aIdx - bIdx;
  });
}

function asArray(val) {
  return Array.isArray(val) ? val : [];
}

function asObject(val) {
  return val && typeof val === "object" && !Array.isArray(val) ? val : {};
}

function isNonEmptyObject(val) {
  return Boolean(val && typeof val === "object" && !Array.isArray(val) && Object.keys(val).length > 0);
}

// Empty safe defaults used only as structural shapes during normalization
export const EMPTY_COLLEGE_DATA = {
  name: "",
  shortName: "",
  abbreviation: "",
  trust: "",
  group: "",
  tagline: "",
  established: 2009,
  campusSize: "",
  leadership: {
    founderDirector: { name: "", title: "", message: "" },
    chairman: { name: "", title: "", image: "", qualification: "", message: "" },
    director: { name: "", title: "", image: "", qualification: "", message: "" },
  },
  approvals: [],
  stats: [],
  contact: {
    address: {
      campus: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
    },
    phones: [],
    emails: {
      admissions: "",
      general: "",
      placements: "",
      director: "",
      registrar: "",
    },
    workingHours: "",
    socialLinks: {},
  },
  vision: "",
  visionSubtext: "",
  mission: [],
  coreValues: [],
  qualityPolicy: {
    title: "",
    description: "",
    standards: [],
  },
  visionGallery: [],
};

export const EMPTY_NAVIGATION_RESULT = {
  navigationData: [],
  quickLinks: [],
};

export const EMPTY_GALLERY_RESULT = {
  galleryData: [],
  galleryCategories: ["All"],
};

export const EMPTY_NEWS_RESULT = {
  newsData: [],
  noticesData: [],
};

export const EMPTY_MANDATORY_DATA = {
  institutionDetails: {
    name: "",
    shortName: "",
    aictePermanentId: "",
    dteCode: "",
    rgpvAffiliation: "",
    rdvvAffiliation: "",
    trust: "",
    type: "",
    address: "",
    principal: "",
  },
  committees: [],
  downloadsList: [],
};

export const EMPTY_NCC_DATA = {
  overview: {
    unitName: "",
    battalion: "",
    headquarters: "",
    wing: "",
    motto: "",
    sanctionedStrength: "",
    description: "",
  },
  anoProfile: {
    name: "",
    rank: "",
    designation: "",
    commissionDate: "",
    training: "",
    experience: "",
    contact: "",
    message: "",
  },
  defenseVacancies: [],
  camps: {
    categories: [],
    attendedCamps: [],
  },
  communityActivities: [],
  certificates: [],
  achievements: [],
  gallery: [],
};

export const EMPTY_PLACEMENTS_DATA = {
  overview: {
    highestPackage: "",
    highestPackageDetail: "",
    averagePackage: "",
    totalOffers: "",
    recruitersCount: "",
    placementRate: "",
    tpoHead: {
      name: "",
      designation: "",
      email: "",
      phone: "",
      message: "",
    },
  },
  highlights: [],
  packageBands: [],
  topRecruiters: [],
  crtModules: [],
};

// ---------- Normalizers (preserve exact frontend shape) ----------

function normalizeCollegeData(raw) {
  const src = asObject(raw);
  const contact = asObject(src.contact);
  const leadership = asObject(src.leadership);
  const qualityPolicy = asObject(src.qualityPolicy);

  return {
    ...EMPTY_COLLEGE_DATA,
    ...src,
    group: src.group ?? src.group_name ?? "",
    leadership: {
      founderDirector: {
        ...EMPTY_COLLEGE_DATA.leadership.founderDirector,
        ...asObject(leadership.founderDirector),
      },
      chairman: {
        ...EMPTY_COLLEGE_DATA.leadership.chairman,
        ...asObject(leadership.chairman),
      },
      director: {
        ...EMPTY_COLLEGE_DATA.leadership.director,
        ...asObject(leadership.director),
      },
    },
    approvals: asArray(src.approvals),
    stats: asArray(src.stats),
    contact: {
      ...EMPTY_COLLEGE_DATA.contact,
      ...contact,
      address: {
        ...EMPTY_COLLEGE_DATA.contact.address,
        ...asObject(contact.address),
      },
      phones: asArray(contact.phones),
      emails: {
        ...EMPTY_COLLEGE_DATA.contact.emails,
        ...asObject(contact.emails),
      },
      socialLinks: asObject(contact.socialLinks),
    },
    mission: asArray(src.mission),
    coreValues: asArray(src.coreValues),
    qualityPolicy: {
      ...EMPTY_COLLEGE_DATA.qualityPolicy,
      ...qualityPolicy,
      standards: asArray(qualityPolicy.standards),
    },
    visionGallery: asArray(src.visionGallery),
  };
}

function normalizeDepartments(raw) {
  return preserveOrder(asArray(raw), DEPARTMENTS_ORDER).map((dept) => ({
    ...asObject(dept),
    hod: asObject(dept?.hod),
    mission: asArray(dept?.mission),
    faculty: asArray(dept?.faculty),
    laboratories: asArray(dept?.laboratories),
    programsOffered: asArray(dept?.programsOffered),
    keyStats: asArray(dept?.keyStats),
  }));
}

function normalizeEvents(raw) {
  return preserveOrder(asArray(raw), EVENTS_ORDER).map((ev) => ({
    ...asObject(ev),
    featured: Boolean(ev?.featured),
    highlights: asArray(ev?.highlights),
  }));
}

function normalizeFacilities(raw) {
  return preserveOrder(asArray(raw), FACILITIES_ORDER).map((fac) => ({
    ...asObject(fac),
    features: asArray(fac?.features),
  }));
}

function normalizePrograms(raw) {
  return preserveOrder(asArray(raw), PROGRAMS_ORDER).map((prog) => ({
    ...asObject(prog),
    highlights: asArray(prog?.highlights),
    careers: asArray(prog?.careers),
  }));
}

function normalizeMandatoryData(raw) {
  const src = asObject(raw);
  return {
    institutionDetails: {
      ...EMPTY_MANDATORY_DATA.institutionDetails,
      ...asObject(src.institutionDetails),
    },
    committees: asArray(src.committees),
    downloadsList: asArray(src.downloadsList),
  };
}

function normalizeNccData(raw) {
  const src = asObject(raw);
  const camps = asObject(src.camps);
  return {
    overview: {
      ...EMPTY_NCC_DATA.overview,
      ...asObject(src.overview),
    },
    anoProfile: {
      ...EMPTY_NCC_DATA.anoProfile,
      ...asObject(src.anoProfile),
    },
    defenseVacancies: asArray(src.defenseVacancies),
    camps: {
      ...EMPTY_NCC_DATA.camps,
      ...camps,
      categories: asArray(camps.categories),
      attendedCamps: asArray(camps.attendedCamps),
    },
    communityActivities: asArray(src.communityActivities),
    certificates: asArray(src.certificates),
    achievements: asArray(src.achievements),
    gallery: asArray(src.gallery),
  };
}

function normalizePlacementsData(raw) {
  const src = asObject(raw);
  const overview = asObject(src.overview);
  return {
    overview: {
      ...EMPTY_PLACEMENTS_DATA.overview,
      ...overview,
      tpoHead: {
        ...EMPTY_PLACEMENTS_DATA.overview.tpoHead,
        ...asObject(overview.tpoHead),
      },
    },
    highlights: asArray(src.highlights),
    packageBands: asArray(src.packageBands),
    topRecruiters: asArray(src.topRecruiters),
    crtModules: asArray(src.crtModules),
  };
}

// ---------- Core reusable API-first + local JSON fallback utility ----------

/**
 * Fetches data from the backend API first via Axios.
 * Validates the response; if the request fails, times out, returns 4xx/5xx,
 * or returns empty/invalid data, transparently loads the corresponding local fallback.
 *
 * Priority 1: Live API data (cached briefly for deduplication & speed).
 * Priority 2: Local fallback data (lazy-loaded ONLY on failure, never cached).
 */
export async function fetchWithFallback(
  endpoint,
  fallbackLoader,
  {
    transform = (res) => res?.data,
    validate = (res) => res?.data !== null && res?.data !== undefined,
    force = false,
  } = {}
) {
  const result = await fetchWithFallbackMeta(endpoint, fallbackLoader, {
    transform,
    validate,
    force,
  });
  return result.data;
}

async function fetchWithFallbackMeta(
  endpoint,
  fallbackLoader,
  {
    transform = (res) => res?.data,
    validate = (res) => res?.data !== null && res?.data !== undefined,
    force = false,
  } = {}
) {
  const now = Date.now();
  if (!force) {
    if (CACHE_TTL_MS > 0) {
      const cached = responseCache.get(endpoint);
      if (cached && cached.expiresAt > now) {
        return { data: cached.value, isLive: true };
      }
    }
    const existing = inFlightRequests.get(endpoint);
    if (existing) {
      return existing;
    }
  }

  const resolveFallback = async () => {
    // Clear any expired API entry so the next request retries the backend immediately
    responseCache.delete(endpoint);
    if (typeof fallbackLoader === "function") {
      try {
        const localData = await fallbackLoader();
        return { data: localData, isLive: false };
      } catch (fallbackErr) {
        if (process.env.NODE_ENV !== "production") {
          console.error(`[Fallback] Failed to load backup for ${endpoint}:`, fallbackErr?.message || fallbackErr);
        }
      }
    }
    return { data: fallbackLoader, isLive: false };
  };

  const requestPromise = api
    .get(endpoint)
    .then(async (response) => {
      const payload = response?.data;
      if (!payload || payload.success === false || !validate(payload)) {
        if (process.env.NODE_ENV !== "production") {
          console.warn(`[API] Invalid/empty response for ${endpoint}, using local fallback.`);
        }
        return resolveFallback();
      }
      const normalized = transform(payload);
      if (CACHE_TTL_MS > 0) {
        responseCache.set(endpoint, {
          value: normalized,
          expiresAt: Date.now() + CACHE_TTL_MS,
        });
      }
      return { data: normalized, isLive: true };
    })
    .catch(async (error) => {
      if (process.env.NODE_ENV !== "production" || typeof window === "undefined") {
        const status = error?.response?.status;
        console.warn(
          `[API] Request failed for ${endpoint}${status ? ` (HTTP ${status})` : ""}, using local fallback:`,
          error?.message || error
        );
      }
      return resolveFallback();
    })
    .finally(() => {
      inFlightRequests.delete(endpoint);
    });

  inFlightRequests.set(endpoint, requestPromise);
  return requestPromise;
}

// ---------- Public fetchers for all 12 APIs (API first -> lazy lib/data fallback) ----------

const loadCollegeFallback = async () =>
  normalizeCollegeData((await import("@/lib/data/collegeData")).collegeData);

const loadNavigationFallback = async () => {
  const mod = await import("@/lib/data/navigationData");
  return {
    navigationData: asArray(mod.navigationData),
    quickLinks: asArray(mod.quickLinks),
  };
};

export function getCollegeData(options) {
  return fetchWithFallback("/college-data", loadCollegeFallback, {
    ...options,
    validate: (res) =>
      isNonEmptyObject(res.data) && Boolean(res.data.name || res.data.shortName || res.data.contact),
    transform: (res) => normalizeCollegeData(res.data),
  });
}

export function getDepartments(options) {
  return fetchWithFallback(
    "/departments",
    async () => normalizeDepartments((await import("@/lib/data/departmentsData")).departmentsData),
    {
      ...options,
      validate: (res) => Array.isArray(res.data) && res.data.length > 0,
      transform: (res) => normalizeDepartments(res.data),
    }
  );
}

export function getEvents(options) {
  return fetchWithFallback(
    "/events",
    async () => normalizeEvents((await import("@/lib/data/eventsData")).eventsData),
    {
      ...options,
      validate: (res) => Array.isArray(res.data) && res.data.length > 0,
      transform: (res) => normalizeEvents(res.data),
    }
  );
}

export function getFacilities(options) {
  return fetchWithFallback(
    "/facilities",
    async () => normalizeFacilities((await import("@/lib/data/facilitiesData")).facilitiesData),
    {
      ...options,
      validate: (res) => Array.isArray(res.data) && res.data.length > 0,
      transform: (res) => normalizeFacilities(res.data),
    }
  );
}

export function getGallery(options) {
  return fetchWithFallback(
    "/gallery",
    async () => {
      const mod = await import("@/lib/data/galleryData");
      return {
        galleryData: asArray(mod.galleryData),
        galleryCategories: asArray(mod.galleryCategories).length
          ? asArray(mod.galleryCategories)
          : ["All"],
      };
    },
    {
      ...options,
      validate: (res) => Array.isArray(res.data) && res.data.length > 0,
      transform: (res) => {
        const galleryData = asArray(res.data);
        const galleryCategories = asArray(res.galleryCategories);
        return {
          galleryData,
          galleryCategories: galleryCategories.length ? galleryCategories : ["All"],
        };
      },
    }
  );
}

export function getMandatoryData(options) {
  return fetchWithFallback(
    "/mandatory",
    async () => normalizeMandatoryData((await import("@/lib/data/mandatoryData")).mandatoryData),
    {
      ...options,
      validate: (res) =>
        isNonEmptyObject(res.data) &&
        Boolean(
          res.data.institutionDetails ||
            res.data.committees ||
            res.data.downloadsList
        ),
      transform: (res) => normalizeMandatoryData(res.data),
    }
  );
}

export function getNccData(options) {
  return fetchWithFallback(
    "/ncc",
    async () => normalizeNccData((await import("@/lib/data/nccData")).nccData),
    {
      ...options,
      validate: (res) =>
        isNonEmptyObject(res.data) &&
        Boolean(res.data.overview || res.data.anoProfile || res.data.defenseVacancies),
      transform: (res) => normalizeNccData(res.data),
    }
  );
}

export function getNavigation(options) {
  return fetchWithFallback("/navigation", loadNavigationFallback, {
    ...options,
    validate: (res) =>
      Array.isArray(res.data?.navigationData) && res.data.navigationData.length > 0,
    transform: (res) => ({
      navigationData: asArray(res.data?.navigationData),
      quickLinks: asArray(res.data?.quickLinks),
    }),
  });
}

export function getNews(options) {
  return fetchWithFallback(
    "/news",
    async () => {
      const mod = await import("@/lib/data/newsData");
      return {
        newsData: asArray(mod.newsData),
        noticesData: asArray(mod.noticesData),
      };
    },
    {
      ...options,
      validate: (res) =>
        (Array.isArray(res.data?.newsData) && res.data.newsData.length > 0) ||
        (Array.isArray(res.data?.noticesData) && res.data.noticesData.length > 0),
      transform: (res) => ({
        newsData: asArray(res.data?.newsData),
        noticesData: asArray(res.data?.noticesData),
      }),
    }
  );
}

export function getPlacementsData(options) {
  return fetchWithFallback(
    "/placements",
    async () => normalizePlacementsData((await import("@/lib/data/placementsData")).placementsData),
    {
      ...options,
      validate: (res) =>
        isNonEmptyObject(res.data) &&
        Boolean(res.data.overview || res.data.highlights || res.data.topRecruiters),
      transform: (res) => normalizePlacementsData(res.data),
    }
  );
}

export function getPrograms(options) {
  return fetchWithFallback(
    "/programs",
    async () => normalizePrograms((await import("@/lib/data/programsData")).programsData),
    {
      ...options,
      validate: (res) => Array.isArray(res.data) && res.data.length > 0,
      transform: (res) => normalizePrograms(res.data),
    }
  );
}

export function getPlacementTeam(options) {
  return fetchWithFallback(
    "/placement-team",
    async () => asArray((await import("@/lib/data/placementTeamData")).teamMembers),
    {
      ...options,
      validate: (res) => Array.isArray(res.data) && res.data.length > 0,
      transform: (res) => asArray(res.data),
    }
  );
}

/**
 * Fetches layout-level data (college-data & navigation) in parallel along with
 * whether each payload came from the live API, so fallback payloads are never
 * primed into the client cache.
 */
export async function getInitialSiteData() {
  const [college, navigation] = await Promise.all([
    fetchWithFallbackMeta("/college-data", loadCollegeFallback, {
      validate: (res) =>
        isNonEmptyObject(res.data) && Boolean(res.data.name || res.data.shortName || res.data.contact),
      transform: (res) => normalizeCollegeData(res.data),
    }),
    fetchWithFallbackMeta("/navigation", loadNavigationFallback, {
      validate: (res) =>
        Array.isArray(res.data?.navigationData) && res.data.navigationData.length > 0,
      transform: (res) => ({
        navigationData: asArray(res.data?.navigationData),
        quickLinks: asArray(res.data?.quickLinks),
      }),
    }),
  ]);

  return {
    collegeData: college.data,
    collegeIsLive: college.isLive,
    navigation: navigation.data,
    navigationIsLive: navigation.isLive,
  };
}

/**
 * Seeds the client-side cache with live SSR-fetched API data so client components
 * do not fire duplicate network requests for data already rendered on the server.
 */
export function primeCache(endpoint, value, { isLive = true } = {}) {
  if (!endpoint || value == null || !isLive) return;
  const existing = responseCache.get(endpoint);
  if (!existing || existing.expiresAt <= Date.now()) {
    responseCache.set(endpoint, {
      value,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
  }
}

/**
 * Clears cached API entries (useful for tests or manual refresh).
 */
export function clearApiCache() {
  responseCache.clear();
  inFlightRequests.clear();
}
