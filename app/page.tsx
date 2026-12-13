'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Camera,
  Sparkles,
  Factory,
  ArrowRight,
  Globe,
  ChevronDown,
  MessageCircle,
  Layers,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/lib/translations';

const WA_NUMBER = '6282179746840';

export default function PortalGatewayPage() {
  const { lang, setLang, t } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);

  const changeLanguage = (newLang: Language) => {
    setLang(newLang);
    setLangOpen(false);
  };

  const waConsultUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    'Halo Kami Group, saya ingin konsultasi mengenai layanan KamiPhotoin / KamiDigitalin / Kamindustri.'
  )}`;

  const divisions = [
    {
      id: 'kamiphotoin',
      href: '/photobooth',
      tag: t.portal_photo_tag,
      title: t.portal_photo_title,
      desc: t.portal_photo_desc,
      cta: t.portal_photo_cta,
      icon: Camera,
      accentBg: 'from-purple-600 to-fuchsia-600',
      badgeClass: 'bg-purple-100 text-purple-700 border-purple-200',
      iconBoxClass: 'bg-purple-50 text-purple-600 border-purple-200',
      borderHover: 'hover:border-purple-400 hover:shadow-purple-500/15',
      buttonClass: 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/20',
      checkColor: 'text-purple-600',
      highlights: [
        'Paket Basic (500K), Standar (1 JT), Premium (1,5 JT)',
        'Kamera Sony ZVE-10, iPad A16 & Lighting Studio',
        'Cetak Foto Instan Unlimited Hard File',
      ],
    },
    {
      id: 'kamidigitalin',
      href: '/digitalin',
      tag: t.portal_digi_tag,
      title: t.portal_digi_title,
      desc: t.portal_digi_desc,
      cta: t.portal_digi_cta,
      icon: Sparkles,
      accentBg: 'from-brand-600 to-ocean-600',
      badgeClass: 'bg-brand-100 text-brand-700 border-brand-200',
      iconBoxClass: 'bg-brand-50 text-brand-600 border-brand-200',
      borderHover: 'hover:border-brand-500 hover:shadow-brand-500/15',
      buttonClass: 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-600/20',
      checkColor: 'text-brand-600',
      highlights: [
        '16+ Aplikasi Premium (12 Bulan & Lifetime)',
        'Jasa Pembuatan Website & Landing Page .COM',
        'Asistensi Tugas, Olah Data & Turnitin No Repo',
      ],
      featured: true,
    },
    {
      id: 'kamindustri',
      href: '/kamindustri',
      tag: t.portal_ind_tag,
      title: t.portal_ind_title,
      desc: t.portal_ind_desc,
      cta: t.portal_ind_cta,
      icon: Factory,
      accentBg: 'from-amber-500 to-orange-600',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      iconBoxClass: 'bg-amber-50 text-amber-600 border-amber-200',
      borderHover: 'hover:border-amber-500 hover:shadow-amber-500/15',
      buttonClass: 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/20',
      checkColor: 'text-amber-600',
      highlights: [
        'Dashboard Monitoring Produksi & Maintenance',
        'Integrasi Sensor IoT, Telemetry & Alert Otomatis',
        'Sistem Inventory, CMMS & Analitik Data Teknik',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-brand-50/40 to-white">
      {/* Compact Portal Header */}
      <header className="w-full border-b border-slate-200/70 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-700 to-brand-500 flex items-center justify-center text-white shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg text-slate-900 tracking-tight leading-none block">
                KAMI <span className="text-brand-600">ECOSYSTEM</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Portal Layanan Terpadu
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Language Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition"
              >
                <Globe className="w-3.5 h-3.5 text-brand-600" />
                <span className="uppercase">{lang}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50">
                  <button
                    onClick={() => changeLanguage('id')}
                    className={`w-full text-left px-4 py-2 text-xs font-medium ${
                      lang === 'id' ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    🇮🇩 Bahasa Indonesia
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full text-left px-4 py-2 text-xs font-medium ${
                      lang === 'en' ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    🇬🇧 English
                  </button>
                  <button
                    onClick={() => changeLanguage('zh')}
                    className={`w-full text-left px-4 py-2 text-xs font-medium ${
                      lang === 'zh' ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    🇨🇳 中文 (Mandarin)
                  </button>
                </div>
              )}
            </div>

            <a
              href={waConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition"
            >
              <MessageCircle className="w-3.5 h-3.5" /> {t.btn_consult}
            </a>
          </div>
        </div>
      </header>

      {/* Main Selection Hub */}
      <section className="flex-1 flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8 sm:space-y-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100/80 border border-brand-200 text-brand-700 font-bold text-[11px] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
            {t.portal_badge}
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-slate-900 leading-[1.15] tracking-tight">
            {t.portal_title_1}
            <span className="bg-gradient-text">{t.portal_title_2}</span>
          </h1>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed max-w-2xl mx-auto">
            {t.portal_subtitle}
          </p>
        </div>

        {/* 3 Brand Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {divisions.map((item) => {
            const IconComp = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group relative bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 ${item.borderHover} hover:-translate-y-1`}
              >
                {/* Top Gradient Accent Bar */}
                <div className={`h-1.5 w-20 rounded-full bg-gradient-to-r ${item.accentBg}`} />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform ${item.iconBoxClass}`}
                    >
                      <IconComp className="w-7 h-7" />
                    </div>
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border uppercase tracking-wider ${item.badgeClass}`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {item.highlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${item.checkColor}`} />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all ${item.buttonClass}`}
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <p className="text-center text-xs text-slate-400 font-medium">
          {t.portal_hint}
        </p>
      </section>

      {/* Minimal Footer */}
      <footer className="py-5 px-4 border-t border-slate-200/70 bg-white/60 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} KAMI Group — KamiPhotoin • KamiDigitalin • Kamindustri. {t.footer_rights}
      </footer>
    </div>
  );
}
