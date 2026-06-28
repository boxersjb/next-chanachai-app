"use client";

import { User, BookOpen, Target, Sparkles, Heart, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center sm:text-left">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {t("เกี่ยวกับ", "About")}{" "}
          <span className="bg-gradient-to-r from-brand-cyan to-brand-indigo bg-clip-text text-transparent">
            {t("ฉัน", "Me")}
          </span>
        </h1>
        <p className="mt-2 text-sm text-zinc-400 font-mono">
          {t("ทำความรู้จักประวัติส่วนตัว วัตถุประสงค์ในการทำงาน และจุดแข็งของผม", "Get to know more about my background, objectives, and strengths.")}
        </p>
      </div>

      {/* Grid of details */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Personal Profile */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-cyan/10 p-3 text-brand-cyan">
              <User className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              {t("ประวัติส่วนตัว", "Personal Profile")}
            </h2>
          </div>
          <ul className="space-y-3 font-sans text-sm text-zinc-400">
            <li>
              <strong className="text-zinc-300">{t("ชื่อ-นามสกุล:", "Full Name:")}</strong> Chanachai Pansarakam
            </li>
            <li>
              <strong className="text-zinc-300">{t("อายุ:", "Age:")}</strong> 29
            </li>
            <li>
              <strong className="text-zinc-300">{t("สัญชาติ:", "Nationality:")}</strong> {t("ไทย", "Thai")}
            </li>
            <li>
              <strong className="text-zinc-300">{t("ทักษะภาษา:", "Language:")}</strong> {t("ไทย (ภาษาแม่), อังกฤษ (ดี)", "Thai (Native), English (Good)")}
            </li>
            <li>
              <strong className="text-zinc-300">{t("ที่อยู่:", "Address:")}</strong> {t("กรุงเทพฯ, ประเทศไทย", "Bangkok, Thailand")}
            </li>
          </ul>
        </div>

        {/* Education History */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-indigo/10 p-3 text-brand-indigo">
              <BookOpen className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              {t("ประวัติการศึกษา", "Education History")}
            </h2>
          </div>
          <ul className="space-y-4 font-sans text-sm text-zinc-400">
            <li className="relative pl-4 border-l border-white/10">
              <span className="font-mono text-xs text-brand-cyan font-bold block mb-1">{t("2024 - ปัจจุบัน", "2024 - Present")}</span>
              <strong className="text-zinc-300 block">{t("ปริญญาตรี สาขาเทคโนโลยีสารสนเทศ", "Bachelor of Science in Information Technology")}</strong>
              <span>Southeast Asia University (SAU)</span>
            </li>
            <li className="relative pl-4 border-l border-white/10">
              <span className="font-mono text-xs text-zinc-500 block mb-1">2015 - 2017</span>
              <strong className="text-zinc-300 block">{t("ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)", "High Vocational Certificate (ปวส.)")}</strong>
              <span>Chaiyaphum Technical College</span>
            </li>
            <li className="relative pl-4 border-l border-white/10">
              <span className="font-mono text-xs text-zinc-500 block mb-1">2012 - 2015</span>
              <strong className="text-zinc-300 block">{t("ประกาศนียบัตรวิชาชีพ (ปวช.)", "Vocational Certificate (ปวช.)")}</strong>
              <span>Chaiyaphum College of Agriculture and Technology</span>
            </li>
          </ul>
        </div>

        {/* Career Objective */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-violet/10 p-3 text-brand-violet">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              {t("เป้าหมายการทำงาน", "Career Objective")}
            </h2>
          </div>
          <p className="font-sans text-sm text-zinc-400 leading-relaxed">
            {t(
              "มีความมุ่งมั่นและพร้อมเรียนรู้ในฐานะผู้สำเร็จการศึกษาด้านไอทีที่กำลังมองหาตำแหน่งงานที่ท้าทายในฐานะ Full Stack Developer โดยตั้งเป้าที่จะนำทักษะด้านโครงสร้างตรรกะฝั่งหลังบ้าน (Node.js/ระบบจัดการฐานข้อมูล) ร่วมกับเฟรมเวิร์กฝั่งหน้าบ้านยุคใหม่ (React/Next.js) มาสร้างระบบซอฟต์แวร์ที่มีประสิทธิภาพ ปรับขนาดได้ และตอบสนองต่อผู้ใช้งาน พร้อมทั้งเติบโตในการทำงานร่วมกันในทีมที่เป็นมืออาชีพ",
              "Highly motivated IT graduate seeking a challenging position as a Full Stack Developer. Aiming to utilize strong backend logic (Node.js/Database management) and modern frontend frameworks (React/Next.js) to build efficient, scalable, and responsive software systems while growing professionally in a collaborative environment."
            )}
          </p>
        </div>

        {/* Strengths */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-cyan/10 p-3 text-brand-cyan">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              {t("จุดแข็ง", "Strengths")}
            </h2>
          </div>
          <ul className="space-y-2.5 font-sans text-sm text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <span>
                <strong>{t("การแก้ปัญหา:", "Problem Solving:")}</strong>{" "}
                {t("ทักษะการคิดวิเคราะห์เชิงตรรกะที่แข็งแกร่ง สามารถตรวจสอบและแก้ไขโครงสร้างเลย์เอาต์รวมถึงระบบฐานข้อมูลที่ซับซ้อนได้", "Strong logical analysis skills with capability to debug complex layouts and database architecture.")}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <span>
                <strong>{t("การเรียนรู้ด้วยตนเอง:", "Self-learning:")}</strong>{" "}
                {t("สามารถเรียนรู้สิ่งใหม่ๆ ได้เร็ว และปรับตัวเข้ากับสภาพแวดล้อมการเขียนโปรแกรมหรือไลบรารีใหม่ๆ ได้ดี", "Ability to fast-learn and adapt to new programming environments and libraries.")}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <span>
                <strong>{t("การทำงานเป็นทีม:", "Teamwork:")}</strong>{" "}
                {t("พร้อมร่วมงานและปรับตัวเข้ากับการทำงานในรูปแบบ Agile/Scrum ได้อย่างลงตัว", "Highly cooperative and comfortable working in Agile/Scrum structures.")}
              </span>
            </li>
          </ul>
        </div>

        {/* Interests */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-indigo/10 p-3 text-brand-indigo">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              {t("ความสนใจ", "Interests")}
            </h2>
          </div>
          <ul className="space-y-2.5 font-sans text-sm text-zinc-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>{t("ระบบคลาวด์คอมพิวติ้งและสถาปัตยกรรม Serverless", "Cloud Computing & Serverless Architecture")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>{t("การผสานระบบ AI และบอทอัตโนมัติ", "AI Integration & Automation Agents")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>{t("การโต้ตอบหน้าเว็บ UI/UX และระบบ Micro-frontends", "UI/UX Interaction & Micro-frontends")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>{t("ระบบฐานข้อมูลแบบกระจายความปลอดภัยสูง", "Decentralized Databases & Web Security")}</span>
            </li>
          </ul>
        </div>

        {/* Hobbies */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-violet/10 p-3 text-brand-violet">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              {t("งานอดิเรก", "Hobbies")}
            </h2>
          </div>
          <ul className="space-y-2.5 font-sans text-sm text-zinc-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>{t("ร่วมเขียนโปรแกรมและช่วยเหลือคอมมูนิตี้ Open-source", "Contributing to open-source software")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>{t("อ่านบล็อกเทคโนโลยีและหนังสือเกี่ยวกับงานออกแบบระบบ", "Reading tech blogs and system design books")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>{t("เล่นเกมส์วางแผนกลยุทธ์", "Playing strategy video games")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>{t("การถ่ายภาพและการท่องเที่ยวเดินทาง", "Photography & traveling")}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
