import Link from "next/link";
import { SITE_CONFIG, SOCIAL_LINKS, NAV_ITEMS, PARTNERS } from "@/lib/constants";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import { Mail, Phone, MapPin } from "lucide-react";

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  facebook: FaFacebookF,
  youtube: FaYoutube,
  twitter: FaXTwitter,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ocean-900 text-white overflow-hidden">
      {/* Subtle wave top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ocean-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-ocean-400/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 12c2-3 4-4 6-4s4 2 6 2 4-2 6-4" className="stroke-ocean-400" />
                  <path d="M2 16c2-3 4-4 6-4s4 2 6 2 4-2 6-4" className="stroke-ocean-400" opacity="0.5" />
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold">CMSS</span>
                <span className="block text-[10px] text-ocean-400 tracking-wider uppercase">Tanzania</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {SITE_CONFIG.description}
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-ocean-400 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-ocean-400 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-ocean-400 mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-ocean-400 shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.address.building}, {SITE_CONFIG.address.plot}
                  <br />
                  {SITE_CONFIG.address.street}
                  <br />
                  {SITE_CONFIG.address.poBox}
                  <br />
                  {SITE_CONFIG.address.city}, {SITE_CONFIG.address.country}
                </span>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-ocean-400 shrink-0" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="flex gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-ocean-400 shrink-0" />
                  {SITE_CONFIG.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-ocean-400 mb-6">
              Our Partners
            </h4>
            <div className="flex flex-wrap gap-2">
              {PARTNERS.slice(0, 8).map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/40 hover:text-ocean-400 transition-colors duration-200 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full"
                >
                  {partner.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {year} {SITE_CONFIG.fullName}. All Rights Reserved.
          </p>
          <p className="text-xs text-white/20">
            Safeguarding Tanzania&apos;s Waters
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ocean-950 to-transparent pointer-events-none" />
    </footer>
  );
}
