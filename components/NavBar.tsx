"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, User, Code, Briefcase, Image as ImageIcon, Mail, Home, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const navItems = [
    { name: t("หน้าแรก", "Home"), href: "/", icon: Home },
    { name: t("เกี่ยวกับฉัน", "About Me"), href: "/about", icon: User },
    { name: t("ทักษะ", "Skills"), href: "/me/skills", icon: Code },
    { name: t("ผลงาน", "Projects"), href: "/me/projects", icon: Briefcase },
    { name: t("แกลเลอรี", "Gallery"), href: "/me/gallery", icon: ImageIcon },
    { name: t("ติดต่อฉัน", "Contact"), href: "/contact", icon: Mail },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#030014]/75 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-white">
              <span className="bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet bg-clip-text text-transparent">
                PORTFOLIO
              </span>
              <span className="text-xs font-mono font-normal text-white/50 border border-white/10 rounded px-1.5 py-0.2 bg-white/5">
                v1.0
              </span>
            </Link>
          </div>

          {/* Desktop Navigation & Lang Selector */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center space-x-1">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-lg px-3 py-2 font-display text-sm font-medium transition-all duration-300 ${
                      active
                        ? "text-brand-cyan text-glow-cyan"
                        : "text-zinc-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.name}
                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-brand-cyan to-brand-indigo rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs font-bold text-zinc-300 hover:bg-white/10 hover:text-white hover:border-brand-cyan/40 transition-all cursor-pointer focus:outline-none"
              title={t("สลับภาษาเป็นภาษาอังกฤษ", "Switch language to Thai")}
            >
              <Globe className="h-3.5 w-3.5 text-brand-cyan" />
              <span>{language === "th" ? "TH" : "EN"}</span>
            </button>
          </div>

          {/* Mobile Right Container */}
          <div className="flex md:hidden items-center gap-2">
            {/* Language Toggle Button Mobile */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs font-bold text-zinc-300 hover:bg-white/10 transition-all cursor-pointer focus:outline-none"
            >
              <Globe className="h-3.5 w-3.5 text-brand-cyan" />
              <span>{language === "th" ? "TH" : "EN"}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100 border-b border-white/5 bg-[#030014]/95" : "max-h-0 opacity-0 overflow-hidden"
        }`}
        id="mobile-menu"
      >
        <div className="space-y-1 px-4 py-3 sm:px-6">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 font-display text-base font-medium transition-all ${
                  active
                    ? "bg-white/5 text-brand-cyan text-glow-cyan"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
