"use client";

import ProjectCard from "@/components/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();

  const projectsData = [
    {
      title: t("ModernShop - แพลตฟอร์มอีคอมเมิร์ซ", "ModernShop - E-Commerce Platform"),
      description: t(
        "เว็บแอปพลิเคชันอีคอมเมิร์ซแบบตอบสนองเต็มรูปแบบและมีความปลอดภัยสูง มีฟีเจอร์ลงทะเบียนเข้าใช้งาน ตรวจสอบประเภทสินค้า ตะกร้าสินค้า และการเชื่อมต่อชำระเงินด้วย Stripe ที่สมบูรณ์แบบ",
        "A secure, fully-responsive e-commerce web application featuring robust user authentication, product catalog filtering, cart management, and seamless Stripe payment integration."
      ),
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop",
      techStack: ["Next.js", "React", "Node.js", "Express", "MySQL", "Git"],
      role: t(
        "นักพัฒนาฟูลสแต็ก (ออกแบบ MySQL Schema, โครงสร้าง REST API ของระบบหลังบ้าน และจัดการ Webhook ระบบชำระเงิน)",
        "Full Stack Developer (Designed MySQL schemas, structured backend REST APIs, and integrated payment webhooks)."
      ),
      year: "2025",
    },
    {
      title: t("SyncBoard - เครื่องมือทำงานร่วมกันแบบเรียลไทม์", "SyncBoard - Real-time Collaboration Tool"),
      description: t(
        "กระดานทำงานร่วมกันแบบดิจิทัลเรียลไทม์ที่อนุญาตให้สมาชิกในทีมพูดคุยสื่อสารผ่าน WebSockets วางโน้ตกระดาษ และอัปเดตสถานะงานพร้อมกันในทันที",
        "A collaborative real-time digital workspace allowing team members to communicate via WebSockets, place stickies, and update shared project statuses in real-time."
      ),
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=600&auto=format&fit=crop",
      techStack: ["Next.js", "React", "Supabase", "PostgreSQL", "Tailwind CSS"],
      role: t(
        "ผู้พัฒนาระบบฐานข้อมูลและหน้าบ้าน (ตั้งค่าการรับส่งข้อมูลแบบเรียลไทม์บน Supabase, ดีไซน์ Responsive UI และจัดการ Session โลคอล)",
        "Database & Frontend Integration (Configured real-time triggers on Supabase, designed responsive layout, and handled client session states)."
      ),
      year: "2025",
    },
    {
      title: t("FinanceFlow - แดชบอร์ดสรุปวิเคราะห์ข้อมูลการเงิน", "FinanceFlow - Business Analytics Dashboard"),
      description: t(
        "แอปพลิเคชันแสดงข้อมูลเชิงภาพสำหรับวิเคราะห์ค่าใช้จ่าย จัดการข้อมูลใบแจ้งหนี้รายเดือน และส่งออกรายงานวิเคราะห์เป็นไฟล์สเปรดชีตอย่างเป็นระเบียบ",
        "A data visualization application for tracking expenses, managing monthly invoices, and generating custom spreadsheet analysis report cards."
      ),
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
      techStack: ["HTML", "CSS", "Next.js", "PHP", "PostgreSQL", "Docker"],
      role: t(
        "นักพัฒนาฝั่งหน้าบ้าน (สร้างแผนภูมิกราฟข้อมูลด้วย Chart.js, ดีไซน์โครงสร้าง Glassmorphism หรูหรา และแพ็กเกจสภาพแวดล้อมด้วย Docker)",
        "Frontend Engineer (Built data charts using Chart.js, designed premium glassmorphism layouts, and dockerized the environment)."
      ),
      year: "2024",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center sm:text-left">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {t("ผลงานพัฒนาที่", "Featured")}{" "}
          <span className="bg-gradient-to-r from-brand-cyan to-brand-indigo bg-clip-text text-transparent">
            {t("โดดเด่น", "Projects")}
          </span>
        </h1>
        <p className="mt-2 text-sm text-zinc-400 font-mono">
          {t("การแสดงผลงานแอปพลิเคชันฟูลสแต็กและโปรเจกต์พัฒนาระบบซอฟต์แวร์ล่าสุดของผม", "A showcase of my recent full-stack applications and development work.")}
        </p>
      </div>

      {/* Projects List Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project, idx) => (
          <ProjectCard
            key={idx}
            title={project.title}
            description={project.description}
            image={project.image}
            techStack={project.techStack}
            role={project.role}
            year={project.year}
          />
        ))}
      </div>
    </div>
  );
}
