"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Users,
  Landmark,
  Images,
  ShieldCheck,
  LogIn,
} from "lucide-react";

import { useSiteData } from "@/components/providers/SiteDataProvider";
import MobileDrawer from "./MobileDrawer";
import "./Header.css";

/* Items that go into the rounded second-row bar (matched by title, case-insensitive) */
const SECOND_ROW_KEYS = [
  "placement",
  "campus",
  "gallery",
  "mandatory",
  "about",
  "academic",
  "admission",
];

const ICON_MAP = [
  { key: "placement", Icon: Users },
  // { key: "campus", Icon: Landmark },
  // { key: "gallery", Icon: Images },
  // { key: "mandatory", Icon: ShieldCheck },
];

const getIcon = (title = "") => {
  const t = title.toLowerCase();
  const found = ICON_MAP.find((i) => t.includes(i.key));
  return found ? found.Icon : null;
};

export default function Header() {
  const { navigationData } = useSiteData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [wrappedIndices, setWrappedIndices] = useState([]);
  const [dropdownShift, setDropdownShift] = useState(0);

  const headerRef = useRef(null);
  const pillListRef = useRef(null);
  const dropdownRefs = useRef({});
  const closeTimer = useRef(null);

  // Scroll behavior
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detect wrapped pillbar items so leading separators on wrapped rows are hidden cleanly
  const updatePillWrap = useCallback(() => {
    const ul = pillListRef.current;
    if (!ul) return;
    const items = Array.from(ul.children);
    if (items.length === 0) {
      setWrappedIndices([]);
      return;
    }
    const firstTop = items[0].offsetTop;
    const rowStarts = [];
    let prevTop = firstTop;
    items.forEach((el, idx) => {
      if (idx > 0 && el.offsetTop > prevTop + 4) {
        rowStarts.push(idx);
        prevTop = el.offsetTop;
      }
    });
    setWrappedIndices((prev) =>
      prev.length === rowStarts.length && prev.every((v, i) => v === rowStarts[i])
        ? prev
        : rowStarts,
    );
  }, []);

  useEffect(() => {
    updatePillWrap();
    const handleResize = () => {
      requestAnimationFrame(updatePillWrap);
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
      setActiveDropdown(null);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updatePillWrap]);

  // Outside click and Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      clearTimeout(closeTimer.current);
    };
  }, []);

  // Mobile body scroll
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Clamp open dropdown inside viewport horizontally
  useEffect(() => {
    if (!activeDropdown) {
      setDropdownShift(0);
      return;
    }
    const raf = requestAnimationFrame(() => {
      const ddEl = dropdownRefs.current[activeDropdown];
      if (!ddEl) {
        setDropdownShift(0);
        return;
      }
      const rect = ddEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const margin = 12;
      let shift = 0;
      if (rect.right > vw - margin) {
        shift = vw - margin - rect.right;
      } else if (rect.left < margin) {
        shift = margin - rect.left;
      }
      setDropdownShift((prev) => (prev === shift ? prev : shift));
    });
    return () => cancelAnimationFrame(raf);
  }, [activeDropdown]);

  const openDropdown = (title) => {
    clearTimeout(closeTimer.current);
    if (activeDropdown !== title) {
      setDropdownShift(0);
    }
    setActiveDropdown(title);
  };

  const closeDropdown = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setActiveDropdown(null);
      setDropdownShift(0);
    }, 180);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const hasDropdown = (item) =>
    item.megaMenu
      ? Array.isArray(item.categories) && item.categories.length > 0
      : Array.isArray(item.items) && item.items.length > 0;

  /* Split navigation into the two rows (data itself is untouched) */
  const matchesSecond = (item) =>
    SECOND_ROW_KEYS.some((k) => (item.title || "").toLowerCase().includes(k));
  const anyMatch = navigationData.some(matchesSecond);

  const topItems = [];
  const secondItems = [];
  navigationData.forEach((item, index) => {
    const second = anyMatch ? matchesSecond(item) : true;
    (second ? secondItems : topItems).push({ item, index });
  });

  /* Order second-row items to match SECOND_ROW_KEYS (About Us, Academics, Admissions after Mandatory Info) */
  const getOrder = (title = "") => {
    const t = title.toLowerCase();
    const idx = SECOND_ROW_KEYS.findIndex((k) => t.includes(k));
    return idx === -1 ? SECOND_ROW_KEYS.length : idx;
  };
  secondItems.sort(
    (a, b) => getOrder(a.item.title) - getOrder(b.item.title),
  );

  const isPillWrapped = wrappedIndices.length > 0;

  const renderItem = ({ item, index }, { row, position, total }) => {
    const dropdown = hasDropdown(item);
    const isMega = item.megaMenu && Array.isArray(item.categories);
    const isOpen = activeDropdown === item.title;
    const Icon = row === 2 ? getIcon(item.title) : null;
    // keep dropdowns inside the screen: last two items of row 2 open right-aligned
    const alignRight = row === 2 && position >= total - 2 && total > 2;
    const showSeparator =
      row === 2 && position > 0 && !wrappedIndices.includes(position);

    return (
      <li
        key={`${item.title || item.href || "item"}-${index}`}
        className={`bgi-nav-item shrink-0 whitespace-nowrap ${row === 2 ? "in-pill" : ""} ${
          isOpen ? "z-30" : ""
        }`}
        onMouseEnter={() => dropdown && openDropdown(item.title)}
      >
        {showSeparator && (
          <span className="bgi-sep shrink-0" aria-hidden="true" />
        )}

        <Link
          href={item.href || "#"}
          className={`bgi-nav-link whitespace-nowrap text-[11px] xl:text-xs 2xl:text-sm px-1.5 xl:px-2.5 ${isOpen ? "is-open" : ""}`}
          aria-haspopup={dropdown ? "true" : undefined}
          aria-expanded={dropdown ? isOpen : undefined}
          onFocus={() => dropdown && openDropdown(item.title)}
          onClick={(e) => {
            if (
              dropdown &&
              !isOpen &&
              typeof window !== "undefined" &&
              window.matchMedia?.("(hover: none)").matches
            ) {
              e.preventDefault();
              openDropdown(item.title);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && dropdown) {
              e.preventDefault();
              openDropdown(item.title);
            }
          }}
        >
          {Icon && <Icon className="bgi-nav-icon shrink-0" size={14} />}
          <span>{item.title}</span>
          {dropdown && (
            <ChevronDown
              className={`bgi-chevron shrink-0 ${isOpen ? "is-open" : ""}`}
            />
          )}
        </Link>

        {/* MEGA MENU */}
        {isMega && (
          <div
            ref={(el) => {
              if (el) dropdownRefs.current[item.title] = el;
            }}
            className={`bgi-dropdown bgi-mega-dropdown ${alignRight ? "align-right" : ""} ${
              isOpen ? "is-open" : ""
            }`}
            style={
              isOpen && dropdownShift !== 0
                ? alignRight
                  ? { right: `${-dropdownShift}px` }
                  : { left: `calc(50% + ${dropdownShift}px)` }
                : undefined
            }
          >
            <div className="bgi-dropdown-panel bgi-mega-panel max-h-[calc(100dvh-105px)] overflow-y-auto overscroll-contain">
              <div className="bgi-dd-head">
                <span className="bgi-dd-title">
                  <i className="bgi-dd-dot" />
                  {item.title}
                </span>
                {item.href && item.href !== "#" && (
                  <Link href={item.href} className="bgi-dd-viewall">
                    View all
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              <div className="bgi-mega-grid">
                {item.categories.map((category, catIndex) => (
                  <div
                    key={`${category.heading || "cat"}-${catIndex}`}
                    className="bgi-mega-category"
                  >
                    <div className="bgi-mega-heading">
                      <span>{category.heading}</span>
                    </div>
                    <div className="bgi-mega-list">
                      {category.items.map((sub, subIndex) => (
                        <Link
                          key={`${sub.href || "link"}-${catIndex}-${subIndex}`}
                          href={sub.href}
                          className="bgi-dropdown-link"
                          style={{ "--i": catIndex * 2 + subIndex }}
                        >
                          <span className="bgi-link-label">
                            <i className="bgi-bullet" />
                            {sub.name}
                          </span>
                          {sub.tag ? (
                            <span className="bgi-tag">{sub.tag}</span>
                          ) : (
                            <ArrowRight className="bgi-link-arrow" size={14} />
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bgi-mega-footer">
                <div className="bgi-mega-footer-text">
                  <span className="bgi-spark">
                    <Sparkles size={15} />
                  </span>
                  <span>
                    Need assistance with admissions or branch selection?
                  </span>
                </div>
                <Link href="/admissions/apply" className="bgi-footer-cta">
                  Get Free Counseling
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* STANDARD DROPDOWN */}
        {!isMega && dropdown && (
          <div
            ref={(el) => {
              if (el) dropdownRefs.current[item.title] = el;
            }}
            className={`bgi-dropdown ${alignRight ? "align-right" : ""} ${
              isOpen ? "is-open" : ""
            }`}
            style={
              isOpen && dropdownShift !== 0
                ? alignRight
                  ? { right: `${-dropdownShift}px` }
                  : { left: `calc(50% + ${dropdownShift}px)` }
                : undefined
            }
          >
            <div className="bgi-dropdown-panel max-h-[calc(100dvh-105px)] overflow-y-auto overscroll-contain">
              <div className="bgi-dd-head">
                <span className="bgi-dd-title">
                  <i className="bgi-dd-dot" />
                  {item.title}
                </span>
              </div>

              <div className="bgi-std-list">
                {item.items.map((sub, subIndex) => (
                  <Link
                    key={`${sub.href || "link"}-${subIndex}`}
                    href={sub.href}
                    className="bgi-dropdown-link"
                    style={{ "--i": subIndex }}
                  >
                    <span className="bgi-link-label">
                      <i className="bgi-bullet" />
                      <span>
                        {sub.name}
                        {sub.desc && (
                          <small className="bgi-dropdown-desc">
                            {sub.desc}
                          </small>
                        )}
                      </span>
                    </span>
                    {sub.tag ? (
                      <span className="bgi-tag">{sub.tag}</span>
                    ) : (
                      <ArrowRight className="bgi-link-arrow" size={14} />
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </li>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`bgi-header w-full max-w-full ${isScrolled ? "is-scrolled" : ""}`}
      onMouseLeave={closeDropdown}
    >
      <div className="bgi-inner w-full max-w-full flex items-center justify-between gap-2 lg:gap-3 px-2.5 sm:px-4 lg:px-5">
        {/* BRAND */}
        <Link href="/" className="bgi-brand min-w-0">
          {/* Animated Logo */}
          <div className="bgi-logo-wrap shrink-0">
            <Image
              src="/images/logo1.png"
              alt="Baderia Global Engineering College"
              width={65}
              height={65}
              priority
              className="bgi-logo w-10 h-10 sm:w-12 sm:h-12 xl:w-[58px] xl:h-[58px]"
            />
          </div>

          {/* Animated Brand Details */}
          <div className="bgi-brand-text min-w-0 overflow-hidden">
            {/* First: Group Name */}
            <div className="bgi-brand-top truncate">
              <span>BADERIA GROUP</span>
              <i className="shrink-0" />
              <span style={{ color: "#77727a" }}>Estd. 2009</span>
            </div>

            {/* Second: College Name */}
            <div className="bgi-brand-name text-sm sm:text-base xl:text-[19px] 2xl:text-[22px] min-w-0">
              <strong className="shrink-0">GLOBAL</strong>
              <span className="truncate">ENGINEERING COLLEGE</span>
            </div>

            {/* Third: Institute and Affiliations */}
            <div className="bgi-brand-sub hidden sm:block truncate text-[10px] xl:text-[11px]">
              Baderia Global Institute of Engg. &amp; Mgmt.
              <span className="bgi-brand-affiliation hidden 2xl:inline">
                {" "}
- AICTE • RGPV • RDVV
              </span>
            </div>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="bgi-nav-area hidden lg:flex lg:flex-col lg:items-end lg:flex-1 lg:min-w-0 lg:gap-1.5">
          {/* Row 1: main items + actions */}
          <div className="bgi-row1 w-full flex items-center justify-end gap-2 min-w-0">
            {topItems.length > 0 && (
              <nav aria-label="Main navigation" className="min-w-0">
                <ul className="bgi-nav flex items-center flex-nowrap">
                  {topItems.map((entry, position) =>
                    renderItem(entry, {
                      row: 1,
                      position,
                      total: topItems.length,
                    }),
                  )}
                </ul>
              </nav>
            )}

            <div className="bgi-spacer flex-1 min-w-1" />

            <div className="bgi-actions flex items-center shrink-0 gap-1.5 xl:gap-2">
              {/* LOGIN BUTTON */}

              <Link
                href="/admissions"
                className="bgi-admission-btn whitespace-nowrap text-[11px] xl:text-xs px-2 xl:px-3 py-1.5"
              >
                <GraduationCap size={15} className="animate-bounce shrink-0" />
                <span>Admissions 2026–27</span>
              </Link>

              <Link
                href="/admissions/apply"
                className="bgi-apply-btn whitespace-nowrap text-[11px] xl:text-xs px-2.5 xl:px-3.5 py-1.5"
              >
                <span>Apply Online</span>
                <ArrowRight size={13} className="shrink-0" />
              </Link>

              {/* <Link
                href="/login"
                className="bgi-login-btn shrink-0"
                aria-label="Administrator Login"
                title="Administrator Login"
              >
                <LogIn size={15} />
              </Link> */}
            </div>
          </div>

          {/* Row 2: rounded pill bar */}
          {secondItems.length > 0 && (
            <nav
              aria-label="Secondary navigation"
              className="bgi-pillbar max-w-full"
              style={isPillWrapped ? { borderRadius: "20px", paddingBlock: "4px" } : undefined}
            >
              <ul
                ref={pillListRef}
                className="bgi-nav flex items-center flex-wrap justify-center gap-y-0.5"
              >
                {secondItems.map((entry, position) =>
                  renderItem(entry, {
                    row: 2,
                    position,
                    total: secondItems.length,
                  }),
                )}
              </ul>
            </nav>
          )}
        </div>

        {/* MOBILE ACTIONS */}
        <div className="bgi-mobile-actions flex lg:hidden items-center gap-2 shrink-0">
          <Link href="/admissions/apply" className="bgi-mobile-apply whitespace-nowrap">
            Apply
          </Link>

          <button
            type="button"
            className="bgi-burger shrink-0"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* BOTTOM GOLD / MAROON ACCENT */}
      <div className="bgi-bottom-bar" />

      {/* EXISTING MOBILE DRAWER */}
      <div className="bgi-mobile-drawer">
        <MobileDrawer isOpen={mobileMenuOpen} onClose={closeMobileMenu} />
      </div>
    </header>
  );
}
