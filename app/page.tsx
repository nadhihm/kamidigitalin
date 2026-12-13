'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Camera,
  Laptop,
  Factory,
  ArrowUpRight,
  Globe,
  ChevronDown,
  MessageCircle,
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
    'Halo KamiGroup, saya ingin tanya mengenai layanan KamiPhotoin / KamiDigitalin / Kamindustri.'
  )}`;

  const units = [
    {
      num: '01',
      href: '/photobooth',
      handle: t.portal_photo_tag,
      title: t.portal_photo_title,
      desc: t.portal_photo_desc,
      cta: t.portal_photo_cta,
      icon: Camera,
      hoverBorder: 'hover:border-purple-600',
      iconStyle: 'bg-purple-50 text-purple-700',
      ctaHover: 'group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600',
      tags: ['Mulai 500K', 'Kamera Sony ZVE-10', 'Cetak Instant'],
    },
    {
      num: '02',
      href: '/digitalin',
      handle: t.portal_digi_tag,
      title: t.portal_digi_title,
      desc: t.portal_digi_desc,
      cta: t.portal_digi_cta,
      icon: Laptop,
      hoverBorder: 'hover:border-brand-600',
      iconStyle: 'bg-brand-50 text-brand-700',
      ctaHover: 'group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600',
      tags: ['16+ Aplikasi Premium', 'Jasa Website', 'Riset & Turnitin'],
    },
    {
      num: '03',
      href: '/kamindustri',
      handle: t.portal_ind_tag,
      title: t.portal_ind_title,
      desc: t.portal_ind_desc,
      cta: t.portal_ind_cta,
      icon: Factory,
      hoverBorder: 'hover:border-slate-900',
      iconStyle: 'bg-amber-50 text-amber-700',
      ctaHover: 'group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900',
      tags: ['Monitoring Produksi', 'Stok & CMMS', 'Sensor IoT & Data'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Clean Minimal Brand Header */}
      <header className="w-full border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-heading font-extrabold text-sm tracking-tighter">
              KG
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-heading font-extrabold text-lg text-slate-900 tracking-tight">
                KAMI<span className="text-brand-600">GROUP</span>
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            {/* Language Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
              >
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <span className="uppercase">{lang}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50">
                  <button
                    onClick={() => changeLanguage('id')}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium ${
                      lang === 'id' ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    🇮🇩 Bahasa Indonesia
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium ${
                      lang === 'en' ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    🇬🇧 English
                  </button>
                  <button
                    onClick={() => changeLanguage('zh')}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium ${
                      lang === 'zh' ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-50'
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
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Main Directory Section */}
      <main className="flex-1 flex flex-col justify-center py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-10">
        {/* Heading */}
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
            {t.portal_badge}
          </p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
            {t.portal_title_1}
            <span className="text-brand-600">{t.portal_title_2}</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.portal_subtitle}
          </p>
        </div>

        {/* 3 Brand Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {units.map((unit) => {
            const IconComp = unit.icon;
            return (
              <Link
                key={unit.num}
                href={unit.href}
                className={`group bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6 transition-all duration-200 hover:shadow-lg ${unit.hoverBorder}`}
              >
                <div className="space-y-4">
                  {/* Top row: icon + index/handle */}
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${unit.iconStyle}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] font-bold text-slate-400 font-mono">{unit.num}</span>
                      <span className="block text-[11px] font-semibold text-slate-500">{unit.handle}</span>
                    </div>
                  </div>

                  {/* Brand Name & Copy */}
                  <div className="space-y-2">
                    <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                      {unit.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {unit.desc}
                    </p>
                  </div>

                  {/* Concise metadata tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {unit.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Clean Action Footer */}
                <div className="pt-4 border-t border-slate-100">
                  <div
                    className={`w-full py-2.5 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-between transition-colors ${unit.ctaHover}`}
                  >
                    <span>{unit.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="text-xs text-slate-500">
          {t.portal_hint}
        </p>
      </main>

      {/* Clean Simple Footer */}
      <footer className="py-5 px-4 border-t border-slate-200 bg-white text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} KamiGroup — KamiPhotoin • KamiDigitalin • Kamindustri.
      </footer>
    </div>
  );
}
