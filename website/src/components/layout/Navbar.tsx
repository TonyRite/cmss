"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";

type NavItem = (typeof NAV_ITEMS)[number];
type NavItemWithChildren = NavItem & { children: ReadonlyArray<{ label: string; href: string }> };

function hasChildren(item: NavItem): item is NavItemWithChildren {
  return "children" in item;
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-ocean-900/5 border-b border-ocean-100/50"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isScrolled
                    ? "bg-ocean-400 shadow-md shadow-ocean-400/20"
                    : "bg-white/20 backdrop-blur-sm"
                }`}
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path
                    d="M2 12c2-3 4-4 6-4s4 2 6 2 4-2 6-4"
                    className={isScrolled ? "stroke-white" : "stroke-white"}
                  />
                  <path
                    d="M2 16c2-3 4-4 6-4s4 2 6 2 4-2 6-4"
                    className={isScrolled ? "stroke-white" : "stroke-white"}
                    opacity="0.5"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                    isScrolled ? "text-ocean-900" : "text-white"
                  }`}
                >
                  CMSS
                </span>
                <span
                  className={`text-[10px] font-medium tracking-wider uppercase transition-colors duration-300 leading-tight ${
                    isScrolled ? "text-ocean-500" : "text-white/60"
                  }`}
                >
                  Tanzania
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    hasChildren(item) ? setActiveDropdown(item.label) : null
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      pathname === item.href ||
                      (hasChildren(item) && item.children.some((c) => pathname === c.href))
                        ? isScrolled
                          ? "text-ocean-400 bg-ocean-50"
                          : "text-white bg-white/20"
                        : isScrolled
                          ? "text-ocean-800 hover:text-ocean-400 hover:bg-ocean-50"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                    {hasChildren(item) && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {hasChildren(item) && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 pt-2"
                        >
                          <div className="bg-white rounded-2xl shadow-xl shadow-ocean-900/10 border border-ocean-100/50 overflow-hidden min-w-[200px]">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`block px-5 py-3 text-sm font-medium transition-all duration-200 ${
                                  pathname === child.href
                                    ? "text-ocean-400 bg-ocean-50"
                                    : "text-ocean-800 hover:text-ocean-400 hover:bg-ocean-50/50"
                                }`}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-xl transition-all duration-300 ${
                isScrolled
                  ? "text-ocean-900 hover:bg-ocean-50"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ocean-950/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl"
            >
              <div className="p-6 pt-24">
                <div className="space-y-1">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {hasChildren(item) ? (
                        <div>
                          <button
                            onClick={() =>
                              setActiveDropdown(
                                activeDropdown === item.label ? null : item.label
                              )
                            }
                            className="flex items-center justify-between w-full px-4 py-3 text-lg font-medium text-ocean-900 rounded-xl hover:bg-ocean-50 transition-colors"
                          >
                            {item.label}
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                activeDropdown === item.label ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {activeDropdown === item.label && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden ml-4"
                              >
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className="block px-4 py-2.5 text-base text-ocean-600 hover:text-ocean-400 transition-colors"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          className={`block px-4 py-3 text-lg font-medium rounded-xl transition-colors ${
                            pathname === item.href
                              ? "text-ocean-400 bg-ocean-50"
                              : "text-ocean-900 hover:bg-ocean-50"
                          }`}
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
