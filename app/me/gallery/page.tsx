"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Gallery() {
  const { t } = useLanguage();

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop",
      alt: "Writing clean JS code on VS Code",
      caption: t("เขียนโค้ดภาษา JS ที่สะอาดและเป็นระเบียบบน VS Code", "Writing clean JS code on VS Code"),
    },
    {
      src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop",
      alt: "Polishing UX interactions on client app",
      caption: t("ปรับแต่งรายละเอียดปฏิสัมพันธ์ UX บนฝั่งแอปพลิเคชันไคลเอนต์", "Polishing UX interactions on client app"),
    },
    {
      src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop",
      alt: "Reviewing database tables and structures",
      caption: t("ตรวจสอบโครงสร้างความสัมพันธ์และคีย์ตารางข้อมูลในระบบ Database", "Reviewing database tables and structures"),
    },
    {
      src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
      alt: "Debugging dark theme configurations",
      caption: t("ตรวจสอบดีบักการตั้งค่าธีมสีเข้ม (Dark Theme) ของโปรเจกต์", "Debugging dark theme configurations"),
    },
    {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop",
      alt: "Pair programming in Scrum/Agile session",
      caption: t("การทำงานร่วมกันแบบโปรแกรมมิ่งคู่ (Pair Programming) ในทีม Scrum", "Pair programming in Scrum/Agile session"),
    },
    {
      src: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=600&auto=format&fit=crop",
      alt: "Deploying Docker container images to cloud",
      caption: t("การแพ็กและพุช Docker Image ขึ้นไปรันบนระบบ Cloud", "Deploying Docker container images to cloud"),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center sm:text-left">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {t("แกลเลอรีการ", "Coding")}{" "}
          <span className="bg-gradient-to-r from-brand-cyan to-brand-violet bg-clip-text text-transparent">
            {t("ทำงาน", "Gallery")}
          </span>
        </h1>
        <p className="mt-2 text-sm text-zinc-400 font-mono">
          {t("ภาพถ่ายบรรยากาศการจัดสภาพแวดล้อมการทำงาน การโค้ดดิ้ง และคอมมูนิตี้พัฒนาของผม", "Visual glimpses into my daily coding setup, team discussions, and developer environments.")}
        </p>
      </div>

      {/* Grid of Images */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className="glass-panel group relative overflow-hidden rounded-2xl p-3 transition-all duration-300 flex flex-col"
          >
            {/* Image Container with Aspect Ratio */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-900">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-w-7xl) 100vw, 33vw"
                className="object-cover transition-all duration-500 group-hover:scale-105"
              />
            </div>
            
            {/* Caption */}
            <div className="mt-3 text-center sm:text-left px-1">
              <p className="font-sans text-sm font-medium text-zinc-300 group-hover:text-brand-cyan transition-colors duration-300">
                {image.caption}
              </p>
              <span className="mt-1 font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">
                {t("กิจกรรมที่", "Activity")} #{index + 1}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
