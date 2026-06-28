"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Mail, Phone, Download, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const rolesTH: Record<string, string> = {
  "Full Stack Developer": "นักพัฒนาฟูลสแต็ก",
  "Front-end Developer": "นักพัฒนาฟรอนต์เอนด์",
  "Software Developer": "นักพัฒนาซอฟต์แวร์",
  "Web Developer": "นักพัฒนาเว็บ",
  "UX/UI Developer": "นักออกแบบพัฒนา UI/UX"
};

export default function Contact() {
  const { t, language } = useLanguage();

  // Your static contact info variables (You can edit these directly in the code)
  const name = t("ชนะชัย พันสารคาม", "Chanachai Pansarakam");
  const email = "S6852D10001@sau.ac.th";
  const phone = "064-362-2965";
  const github = "github.com/boxersjb";
  const location = t("กรุงเทพฯ, ประเทศไทย", "Bangkok, Thailand");

  // Dynamic role synced from the Home page role selector
  const [role, setRole] = useState("Full Stack Developer");
  const [isMounted, setIsMounted] = useState(false);

  // Sync role state with localStorage on mount
  useEffect(() => {
    setTimeout(() => {
      setIsMounted(true);
      const savedRole = localStorage.getItem("selectedRole");
      if (savedRole) {
        setRole(savedRole);
      }
    }, 0);
  }, []);

  // Helper to load image asynchronously for canvas drawing
  const loadImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = src;
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
    });
  };

  // Dynamic canvas-based image downloader
  const handleDownloadCard = async () => {
    // Pre-load profile image
    let profileImg: HTMLImageElement | null = null;
    try {
      profileImg = await loadImage("/profile.jpg");
    } catch (err) {
      console.warn("Could not load profile.jpg for canvas drawing, falling back to monogram", err);
    }

    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 450;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 1. Premium Background (Radial Cosmic Gradient)
    const grad = ctx.createRadialGradient(400, 225, 50, 400, 225, 450);
    grad.addColorStop(0, "#0e082b");
    grad.addColorStop(1, "#030014");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 450);

    // 2. Neon Accent Glows
    const purpleGlow = ctx.createRadialGradient(100, 350, 10, 100, 350, 200);
    purpleGlow.addColorStop(0, "rgba(168, 85, 247, 0.15)");
    purpleGlow.addColorStop(1, "rgba(168, 85, 247, 0)");
    ctx.fillStyle = purpleGlow;
    ctx.beginPath();
    ctx.arc(100, 350, 200, 0, Math.PI * 2);
    ctx.fill();

    const cyanGlow = ctx.createRadialGradient(700, 100, 10, 700, 100, 200);
    cyanGlow.addColorStop(0, "rgba(6, 182, 212, 0.15)");
    cyanGlow.addColorStop(1, "rgba(6, 182, 212, 0)");
    ctx.fillStyle = cyanGlow;
    ctx.beginPath();
    ctx.arc(700, 100, 200, 0, Math.PI * 2);
    ctx.fill();

    // 3. Border Framing
    ctx.strokeStyle = "rgba(99, 102, 241, 0.25)"; // Glowing Indigo Border
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, 760, 410);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;
    ctx.strokeRect(30, 30, 740, 390);

    // 4. Draw Profile Image / Fallback Initials (Left Side)
    if (profileImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(160, 225, 75, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      
      // Draw profile image cropped inside the circle
      ctx.drawImage(profileImg, 160 - 75, 225 - 75, 150, 150);
      ctx.restore();

      // Circular Ring border
      ctx.strokeStyle = "rgba(6, 182, 212, 0.4)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(160, 225, 75, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Fallback ring & Monogram letter
      ctx.strokeStyle = "rgba(6, 182, 212, 0.3)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(160, 225, 75, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
      ctx.beginPath();
      ctx.arc(160, 225, 75, 0, Math.PI * 2);
      ctx.fill();

      const initial = name ? name.trim().charAt(0).toUpperCase() : "C";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 72px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(initial, 160, 225);
    }

    // 5. Draw Header Metadata (Right Side)
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText(name, 280, 100);

    // Subtitle
    ctx.fillStyle = "#06b6d4"; // Cyan
    ctx.font = "bold 14px monospace";
    const roleText = language === "th" 
      ? `พอร์ตโฟลิโอ ${rolesTH[role] || role}` 
      : `${role.toUpperCase()} PORTFOLIO`;
    ctx.fillText(roleText, 280, 130);

    // Divider
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(280, 155);
    ctx.lineTo(720, 155);
    ctx.stroke();

    // 6. Draw Content Details
    // Email
    ctx.fillStyle = "#a855f7"; // Violet label
    ctx.font = "bold 11px monospace";
    ctx.fillText(language === "th" ? "ที่อยู่อีเมล (EMAIL ADDRESS)" : "EMAIL ADDRESS", 280, 195);
    ctx.fillStyle = "#e4e4e7"; // zinc-200
    ctx.font = "16px sans-serif";
    ctx.fillText(email, 280, 218);

    // Phone
    ctx.fillStyle = "#6366f1"; // Indigo label
    ctx.font = "bold 11px monospace";
    ctx.fillText(language === "th" ? "เบอร์โทรศัพท์ (PHONE NUMBER)" : "PHONE NUMBER", 280, 265);
    ctx.fillStyle = "#e4e4e7";
    ctx.font = "16px sans-serif";
    ctx.fillText(phone, 280, 288);

    // GitHub
    ctx.fillStyle = "#06b6d4"; // Cyan label
    ctx.font = "bold 11px monospace";
    ctx.fillText(language === "th" ? "ลิงก์โปรไฟล์ GITHUB" : "GITHUB PROFILE", 280, 335);
    ctx.fillStyle = "#e4e4e7";
    ctx.font = "16px sans-serif";
    ctx.fillText(github, 280, 358);

    // Location (Far Right Column)
    ctx.fillStyle = "#71717a"; // zinc-500 label
    ctx.font = "bold 11px monospace";
    ctx.fillText(language === "th" ? "สถานที่พำนักหลัก (LOCATION)" : "BASE LOCATION", 530, 195);
    ctx.fillStyle = "#e4e4e7";
    ctx.font = "16px sans-serif";
    ctx.fillText(location, 530, 218);

    // Footer Stamp
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
    ctx.font = "italic 10px monospace";
    ctx.fillText(
      language === "th" 
        ? "สร้างอัตโนมัติจากหน้าเว็บไซต์พอร์ตโฟลิโอ" 
        : "Generated dynamically from Portfolio Website", 
      510, 400
    );

    // 7. Trigger Direct Image Download
    try {
      const dataURL = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataURL;
      const filePrefix = language === "th" ? "นามบัตร" : "Contact_Card";
      link.download = `${filePrefix}_${name.trim().replace(/\s+/g, "_")}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Failed to download card:", err);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {t("ช่องทางการ", "Get In")}{" "}
          <span className="bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet bg-clip-text text-transparent">
            {t("ติดต่อ", "Touch")}
          </span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-400 font-mono">
          {t(
            "ข้อมูลติดต่อคงที่ของผม นามบัตรดิจิทัลทางขวาจะเปลี่ยนข้อมูลตำแหน่งงานเป้าหมายตามที่คุณกดเลือกในหน้าแรกครับ",
            "My static contact information. The downloadable contact card on the right adjusts dynamically to your selected role."
          )}
        </p>
      </div>

      <div className="mx-auto max-w-4xl w-full grid gap-8 md:grid-cols-5">
        {/* Contact Info Cards (Left/Top) */}
        <div className="md:col-span-3 space-y-4">
          {/* Email Card */}
          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5 transition-all duration-300">
            <div className="rounded-xl bg-brand-cyan/10 p-3.5 text-brand-cyan">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">{t("ที่อยู่อีเมล", "Email Address")}</span>
              <a href={`mailto:${email}`} className="text-zinc-200 hover:text-brand-cyan font-sans text-sm font-semibold transition-colors duration-200">
                {email}
              </a>
            </div>
          </div>

          {/* Phone Card */}
          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5 transition-all duration-300">
            <div className="rounded-xl bg-brand-indigo/10 p-3.5 text-brand-indigo">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">{t("เบอร์โทรศัพท์", "Phone Number")}</span>
              <a href={`tel:${phone}`} className="text-zinc-200 hover:text-brand-indigo font-sans text-sm font-semibold transition-colors duration-200">
                {phone}
              </a>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5 transition-all duration-300">
            <div className="rounded-xl bg-brand-violet/10 p-3.5 text-brand-violet">
              <GithubIcon className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">{t("ลิงก์โปรไฟล์ GitHub", "GitHub Profile")}</span>
              <a href={`https://${github}`} target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-brand-violet font-sans text-sm font-semibold transition-colors duration-200">
                {github}
              </a>
            </div>
          </div>

          {/* Location Info */}
          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5 transition-all duration-300">
            <div className="rounded-xl bg-white/5 p-3.5 text-zinc-400">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">{t("สถานที่พำนักหลัก", "Base Location")}</span>
              <span className="text-zinc-300 font-sans text-sm font-semibold">
                {location}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Card Preview & Download Action (Right/Bottom) */}
        <div className="md:col-span-2 flex">
          <div className="glass-panel w-full rounded-2xl p-6 flex flex-col justify-between items-center text-center relative overflow-hidden group">
            {/* Ambient background light */}
            <div className="absolute -bottom-12 -right-12 h-32 w-32 bg-brand-cyan/10 blur-2xl group-hover:bg-brand-cyan/20 transition-all duration-500 rounded-full" />
            
            <div className="my-auto flex flex-col items-center w-full">
              {/* Dynamic Mini Card Preview */}
              <div className="w-full bg-[#0d0a21]/80 rounded-xl p-4 mb-6 border border-white/5 text-left font-sans shadow-inner">
                <div className="flex items-center gap-3 border-b border-white/5 pb-2.5 mb-2.5">
                  <div className="relative h-8 w-8 rounded-full overflow-hidden border border-brand-cyan/40">
                    <Image
                      src="/profile.jpg"
                      alt="Chanachai Profile Avatar"
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white truncate max-w-[130px]">{name}</h4>
                    <span className="text-[8px] font-mono text-brand-cyan tracking-wider block uppercase">
                      {isMounted ? t(rolesTH[role] || role, role) : "Full Stack Developer"}
                    </span>
                  </div>
                </div>
                <div className="space-y-1 text-[10px]">
                  <p className="truncate text-zinc-400">
                    <strong className="font-mono text-[8px] text-brand-violet mr-1">EM:</strong>{email}
                  </p>
                  <p className="truncate text-zinc-400">
                    <strong className="font-mono text-[8px] text-brand-indigo mr-1">PH:</strong>{phone}
                  </p>
                  <p className="truncate text-zinc-400">
                    <strong className="font-mono text-[8px] text-brand-cyan mr-1">GH:</strong>{github}
                  </p>
                  <p className="truncate text-zinc-400">
                    <strong className="font-mono text-[8px] text-zinc-500 mr-1">LO:</strong>{location}
                  </p>
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-2">{t("นามบัตรดิจิทัล", "Digital Contact Card")}</h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed max-w-[200px] mb-6">
                {t("สร้างไฟล์ภาพนามบัตร PNG ความละเอียดสูงที่สลับตำแหน่งงานเป้าหมายตามคุณเลือกโดยอัตโนมัติ", "Generates a customized, dynamic high-res PNG image matching your selected role.")}
              </p>
            </div>

            <button
              onClick={handleDownloadCard}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-indigo px-5 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-brand-cyan/15 hover:shadow-brand-indigo/25 hover:opacity-95 transition-all duration-300 cursor-pointer focus:outline-none"
            >
              <Download className="h-4 w-4" />
              {t("ดาวน์โหลดนามบัตร", "Download Contact Card")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
