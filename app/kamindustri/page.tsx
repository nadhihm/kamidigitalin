'use client';

import React from 'react';
import {
  Factory,
  Activity,
  Wrench,
  PackageCheck,
  Cpu,
  BarChart3,
  Globe,
  Check,
  MessageCircle,
  ShieldCheck,
  Zap,
  ArrowDown,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const WA_NUMBER = '6282179746840';

export default function KamindustriPage() {
  const { lang, t } = useLanguage();

  const getWaUrl = (topic: string) => {
    const text =
      lang === 'en'
        ? `Hello Kamindustri, I would like to consult regarding *${topic}* for our industrial / operational needs. Please share details on flow and estimation.`
        : lang === 'zh'
        ? `您好 Kamindustri，我想针对工业与运营需求咨询 *${topic}*。请提供方案流程与报价说明。`
        : `Halo Kamindustri, saya ingin konsultasi mengenai *${topic}* untuk kebutuhan industri / operasional kami. Mohon info alur pengerjaan & estimasinya. Terima kasih!`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const capabilities = [
    {
      icon: Activity,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
      title:
        lang === 'en'
          ? 'Production & KPI Monitoring Dashboard'
          : lang === 'zh'
          ? '生产与 KPI 实时监控看板'
          : 'Dashboard Monitoring Produksi & KPI',
      desc:
        lang === 'en'
          ? 'Monitor daily output, machine downtime, OEE, and shift performance in real-time from desktop or mobile.'
          : lang === 'zh'
          ? '在电脑或手机端实时监控每日产量、设备停机时间、OEE 与班组绩效。'
          : 'Pantau output harian, downtime mesin, OEE, dan performa tiap shift secara real-time melalui web.',
      points:
        lang === 'en'
          ? ['Real-time target vs actual tracking', 'Automatic shift & daily PDF/Excel export']
          : lang === 'zh'
          ? ['目标与实际产量实时对比', '一键导出日报与班报 PDF/Excel']
          : ['Tracking target vs aktual produksi', 'Ekspor laporan harian PDF / Excel otomatis'],
    },
    {
      icon: Wrench,
      color: 'bg-slate-100 text-slate-700 border-slate-300',
      title:
        lang === 'en'
          ? 'Asset & Maintenance Management (CMMS)'
          : lang === 'zh'
          ? '设备维保与资产管理系统 (CMMS)'
          : 'Sistem Maintenance & Aset (CMMS)',
      desc:
        lang === 'en'
          ? 'Preventive maintenance scheduling, breakdown repair logs, and machine servicing alerts to prevent costly halts.'
          : lang === 'zh'
          ? '预防性维保排程、故障维修台账及保养到期提醒，降低突发停机风险。'
          : 'Jadwal preventive maintenance, histori perbaikan kerusakan, dan pengingat servis berkala mesin.',
      points:
        lang === 'en'
          ? ['Work order & technician tracking', 'Machine history & QR asset tagging']
          : lang === 'zh'
          ? ['维修工单与技术员派单追踪', '设备履历与二维码资产标签']
          : ['Alur work order & catatan teknisi', 'Histori mesin & label QR kode aset'],
    },
    {
      icon: PackageCheck,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
      title:
        lang === 'en'
          ? 'Warehouse, Sparepart & Procurement Flow'
          : lang === 'zh'
          ? '仓储备件与采购审批数字化'
          : 'Inventory Gudang, Sparepart & Pengadaan',
      desc:
        lang === 'en'
          ? 'Manage raw materials, minimum stock alerts, incoming/outgoing goods, and transparent multi-level PO approvals.'
          : lang === 'zh'
          ? '管理原材料与备件库存、安全库存预警、出入库流水及透明的多级采购审批流。'
          : 'Kontrol stok bahan baku & sparepart, peringatan stok minimum, keluar-masuk barang & approval pengadaan.',
      points:
        lang === 'en'
          ? ['Low-stock automatic notifications', 'Multi-step purchase approval trail']
          : lang === 'zh'
          ? ['安全库存自动预警通知', '可追溯的多级采购审批记录']
          : ['Notifikasi otomatis saat stok menipis', 'Audit trail persetujuan barang rapi'],
    },
    {
      icon: Cpu,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      title:
        lang === 'en'
          ? 'IoT Sensor Telemetry & Instant Alerts'
          : lang === 'zh'
          ? 'IoT 传感器遥测与即时告警'
          : 'Integrasi Sensor IoT & Alert Otomatis',
      desc:
        lang === 'en'
          ? 'Connect temperature, humidity, pressure, or production counter sensors directly to dashboards and WhatsApp alerts.'
          : lang === 'zh'
          ? '接入温度、湿度、压力或产线计数传感器，实时上云并支持 WhatsApp 自动异常告警。'
          : 'Hubungkan sensor suhu, kelembapan, getaran, atau counter produksi ke dashboard dengan notifikasi darurat ke WA.',
      points:
        lang === 'en'
          ? ['24/7 automated threshold alerting', 'Historical telemetry chart logging']
          : lang === 'zh'
          ? ['7x24 小时阈值异常自动报警', '历史传感器数据曲线记录']
          : ['Alert otomatis 24/7 jika melewati batas aman', 'Rekam grafik histori data lapangan'],
    },
    {
      icon: BarChart3,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
      title:
        lang === 'en'
          ? 'Engineering Analytics & Quality Control'
          : lang === 'zh'
          ? '工程数据分析与质量控制 (QC)'
          : 'Analitik Teknik & Quality Control',
      desc:
        lang === 'en'
          ? 'Process capability analysis, Six Sigma / SPC charts, supply chain optimization, and custom Python/Excel automation.'
          : lang === 'zh'
          ? '制程能力分析、SPC 控制图、供应链优化以及定制 Python / Excel 自动化报表工具。'
          : 'Analisis SPC / Quality Control, efisiensi rantai pasok, serta otomasi kalkulasi data dengan Python / Excel VBA.',
      points:
        lang === 'en'
          ? ['Automated QC control charts', 'Production & cost optimization models']
          : lang === 'zh'
          ? ['自动化 QC 质量控制图表', '生产排程与成本优化模型']
          : ['Grafik kendali mutu QC otomatis', 'Pemodelan efisiensi produksi & biaya'],
    },
    {
      icon: Globe,
      color: 'bg-orange-50 text-orange-600 border-orange-200',
      title:
        lang === 'en'
          ? 'B2B Industrial Profile & Vendor Portal'
          : lang === 'zh'
          ? 'B2B 工业官网与内部协作门户'
          : 'Website B2B Industri & Portal Internal',
      desc:
        lang === 'en'
          ? 'Build trustworthy B2B company profiles, product specification catalogs, and internal document/SOP portals.'
          : lang === 'zh'
          ? '打造专业可靠的工业 B2B 企业官网、产品规格目录与内部 SOP 文档管理门户。'
          : 'Pembuatan company profile B2B perusahaan industri, katalog spesifikasi produk, hingga portal dokumen SOP internal.',
      points:
        lang === 'en'
          ? ['Professional B2B catalog & RFQ forms', 'Role-based internal document portal']
          : lang === 'zh'
          ? ['专业 B2B 目录与询盘表单', '分级权限内部文档库门户']
          : ['Katalog produk B2B & form RFQ penawaran', 'Portal dokumen & SOP berbasis hak akses'],
    },
  ];

  const packages = [
    {
      name:
        lang === 'en'
          ? 'Starter Automation & Analytics'
          : lang === 'zh'
          ? '基础自动化与分析工具'
          : 'Starter Tools & Automasi Data',
      badge: 'UKM / WORKSHOP',
      price: 'Mulai Rp 750.000',
      desc:
        lang === 'en'
          ? 'Fast operational tools for workshops, SMEs, QC reporting, or industrial engineering capstone projects.'
          : lang === 'zh'
          ? '适合小型制造企业、车间、QC 报表或工业工程项目的高效轻量化工具。'
          : 'Cocok untuk UKM manufaktur, bengkel, otomasi rekap produksi Excel/Python, atau proyek teknik industri.',
      popular: false,
      features: [
        'Template Dashboard Produksi / QC Interaktif',
        'Otomasi Rekap Data (Excel Macro / Python)',
        'Sistem Input & Laporan PDF/CSV',
        'Panduan Penggunaan & Garansi Revisi',
      ],
    },
    {
      name:
        lang === 'en'
          ? 'Custom Operational Web System'
          : lang === 'zh'
          ? '定制工业运营 Web 系统'
          : 'Custom Sistem Web Operasional',
      badge: 'MOST POPULAR',
      price: 'Mulai Rp 2.500.000',
      desc:
        lang === 'en'
          ? 'Complete web application for warehouse inventory, CMMS maintenance tracking, or real-time plant KPIs.'
          : lang === 'zh'
          ? '适用于仓库库存、设备维保 CMMS 或车间 KPI 实时监控的完整 Web 应用。'
          : 'Aplikasi web lengkap untuk inventory gudang, tracking maintenance (CMMS), atau dashboard produksi multi-user.',
      popular: true,
      features: [
        'Full Custom Web Dashboard (Mobile & Desktop)',
        'Manajemen Role User (Admin, Operator, Manager)',
        'Integrasi QR Code / Export Laporan Instan',
        'Free Setup Cloud Server & Domain .COM / Custom',
        'Support & Maintenance Pendampingan 1 Bulan',
      ],
    },
    {
      name:
        lang === 'en'
          ? 'Enterprise IoT & Plant Integration'
          : lang === 'zh'
          ? '企业级 IoT 与全厂系统集成'
          : 'Enterprise IoT & Integrasi Pabrik',
      badge: 'ENTERPRISE',
      price: 'Custom Penawaran',
      desc:
        lang === 'en'
          ? 'End-to-end solution connecting IoT field sensors, multi-department workflows, and ERP/API integration.'
          : lang === 'zh'
          ? '端到端方案：连接现场 IoT 传感器、跨部门审批流与企业 ERP/API 对接。'
          : 'Solusi menyeluruh menghubungkan sensor IoT lapangan, portal approval lintas divisi, hingga integrasi API/ERP.',
      popular: false,
      features: [
        'Integrasi Sensor IoT & Alert WhatsApp/Telegram',
        'Arsitektur Database Skala Besar & Keamanan Ketat',
        'Portal Dokumen, Audit Trail & Approval Digital',
        'Training Tim Lapangan & SLA Support Prioritas',
      ],
    },
  ];

  return (
    <div className="space-y-14 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white pt-10 sm:pt-14 pb-14 sm:pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 font-bold text-[11px] uppercase tracking-wider">
                <Factory className="w-3.5 h-3.5 text-amber-400" />
                {t.ind_badge}
              </div>

              <h1 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white leading-[1.15] tracking-tight">
                {t.ind_hero_title}
              </h1>

              <p className="text-slate-300 text-xs sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t.ind_hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <a
                  href={getWaUrl('Konsultasi Solusi & Kebutuhan Industri')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all"
                >
                  <MessageCircle className="w-4 h-4" /> {t.ind_cta_primary}
                </a>
                <a
                  href="#paket-industri"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all"
                >
                  <ArrowDown className="w-4 h-4 text-amber-400" /> {t.ind_cta_secondary}
                </a>
              </div>
            </div>

            {/* Right Spec Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                  <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-4 h-4" /> INDUSTRIAL READY STACK
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    CUSTOMIZABLE
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-700/80 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">Monitoring Produksi & OEE</div>
                      <div className="text-slate-400 text-[11px]">Web Dashboard + Export Otomatis</div>
                    </div>
                    <span className="font-extrabold text-amber-400">Real-Time</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-700/80 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">Maintenance & Inventory (CMMS)</div>
                      <div className="text-slate-400 text-[11px]">QR Asset + Kontrol Stok Sparepart</div>
                    </div>
                    <span className="font-extrabold text-cyan-400">Terstruktur</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-700/80 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">IoT Telemetry & WA Alert</div>
                      <div className="text-slate-400 text-[11px]">Notifikasi Anomali Suhu / Mesin</div>
                    </div>
                    <span className="font-extrabold text-emerald-400">24/7 Active</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Dibangun fleksibel menyesuaikan SOP lapangan perusahaan Anda.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px] uppercase tracking-wider">
            {t.ind_services_badge}
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
            {t.ind_services_title}
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
            {t.ind_services_desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const IconComp = cap.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md card-hover-effect flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${cap.color}`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-slate-900">{cap.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{cap.desc}</p>
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {cap.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <a
                  href={getWaUrl(cap.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 pt-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Diskusikan Layanan Ini &rarr;
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Solution Packages */}
      <section id="paket-industri" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-slate-900 text-amber-400 font-bold text-[11px] uppercase tracking-wider">
            {t.ind_pkg_badge}
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
            {t.ind_pkg_title}
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
            {t.ind_pkg_desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`bg-white border rounded-2xl p-6 flex flex-col justify-between space-y-5 relative transition-all duration-200 ${
                pkg.popular
                  ? 'border-amber-500 shadow-xl shadow-amber-500/10 ring-2 ring-amber-500/20'
                  : 'border-slate-200 shadow-xs hover:shadow-md'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider shadow-xs">
                  RECOMMENDED
                </span>
              )}

              <div className="space-y-4">
                <span className="inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 uppercase">
                  {pkg.badge}
                </span>

                <div>
                  <h3 className="font-heading font-bold text-lg text-slate-900">{pkg.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{pkg.desc}</p>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">Estimasi Investasi</span>
                  <span className="font-heading font-extrabold text-2xl text-slate-900">{pkg.price}</span>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  {pkg.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={getWaUrl(`${pkg.name} (${pkg.price})`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                  pkg.popular
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs'
                    : 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
                }`}
              >
                <MessageCircle className="w-4 h-4" /> Konsultasi & Penawaran WA
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
