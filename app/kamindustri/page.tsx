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
  ArrowDown,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const WA_NUMBER = '6282179746840';

export default function KamindustriPage() {
  const { lang, t } = useLanguage();

  const getWaUrl = (topic: string) => {
    const text =
      lang === 'en'
        ? `Hello Kamindustri, I would like to consult regarding *${topic}* for our operational needs.`
        : lang === 'zh'
        ? `您好 Kamindustri，我想咨询 *${topic}*。`
        : `Halo Kamindustri, saya ingin diskusi mengenai *${topic}* untuk kebutuhan kami. Mohon info detail & estimasinya.`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const capabilities = [
    {
      icon: Activity,
      title:
        lang === 'en'
          ? 'Production & KPI Monitoring'
          : lang === 'zh'
          ? '生产与 KPI 监控看板'
          : 'Dashboard Monitoring Produksi',
      desc:
        lang === 'en'
          ? 'Track daily output, downtime, and shift performance directly from web dashboards.'
          : lang === 'zh'
          ? '实时跟踪每日产量、停机时间与班组绩效。'
          : 'Pantau target vs hasil produksi harian, downtime mesin, dan performa shift lewat web.',
      points:
        lang === 'en'
          ? ['Target vs actual output tracking', 'Daily PDF/Excel shift reports']
          : lang === 'zh'
          ? ['目标与实际产量对比', '日报表 PDF/Excel 导出']
          : ['Rekap target vs realisasi produksi', 'Export laporan harian PDF / Excel'],
    },
    {
      icon: Wrench,
      title:
        lang === 'en'
          ? 'Maintenance & Asset Logs (CMMS)'
          : lang === 'zh'
          ? '设备维保与资产台账'
          : 'Pencatatan Maintenance & Aset',
      desc:
        lang === 'en'
          ? 'Preventive maintenance schedules, repair histories, and asset QR tagging.'
          : lang === 'zh'
          ? '预防性维保排程、维修记录及设备二维码台账。'
          : 'Jadwal servis berkala mesin, riwayat perbaikan kerusakan, dan label QR aset.',
      points:
        lang === 'en'
          ? ['Work order & technician history', 'Scheduled maintenance alerts']
          : lang === 'zh'
          ? ['维修工单与技术员记录', '定期保养提醒']
          : ['Catatan work order & teknisi', 'Pengingat jadwal maintenance'],
    },
    {
      icon: PackageCheck,
      title:
        lang === 'en'
          ? 'Warehouse & Sparepart Control'
          : lang === 'zh'
          ? '仓库备件与采购管理'
          : 'Kontrol Stok Gudang & Pengadaan',
      desc:
        lang === 'en'
          ? 'Control raw materials, sparepart balances, minimum stock warnings, and PO approvals.'
          : lang === 'zh'
          ? '管理原材料、备件库存、低库存提醒及采购审批。'
          : 'Pencatatan keluar-masuk bahan baku & sparepart, batas stok aman, dan approval PO.',
      points:
        lang === 'en'
          ? ['Low stock alerts', 'Clear item request & approval flow']
          : lang === 'zh'
          ? ['低库存自动提醒', '清晰的领料与审批记录']
          : ['Peringatan saat stok menipis', 'Alur permintaan & persetujuan barang'],
    },
    {
      icon: Cpu,
      title:
        lang === 'en'
          ? 'IoT Sensor & Telemetry Alerts'
          : lang === 'zh'
          ? '传感器集成与异常告警'
          : 'Integrasi Sensor & Notifikasi WA',
      desc:
        lang === 'en'
          ? 'Log temperature, humidity, pressure, or line counters with WhatsApp threshold alerts.'
          : lang === 'zh'
          ? '采集温度、湿度、压力或产线计数并在异常时发 WhatsApp 告警。'
          : 'Rekam data suhu, kelembapan, tekanan, atau counter produksi plus alert WhatsApp saat anomali.',
      points:
        lang === 'en'
          ? ['Continuous logging charts', 'WhatsApp alert on anomalies']
          : lang === 'zh'
          ? ['历史数据趋势图', '异常即时 WhatsApp 告警']
          : ['Grafik histori pembacaan sensor', 'Kirim notif ke WA bila lewat batas'],
    },
    {
      icon: BarChart3,
      title:
        lang === 'en'
          ? 'Engineering & QC Data Processing'
          : lang === 'zh'
          ? '工程与品控数据分析'
          : 'Pengolahan Data Teknik & QC',
      desc:
        lang === 'en'
          ? 'Statistical Process Control (SPC), calculation tools, and Excel/Python reporting automation.'
          : lang === 'zh'
          ? '制程控制分析 (SPC) 与 Excel/Python 自动化报表工具。'
          : 'Pengolahan data Quality Control (SPC), optimasi proses, dan otomasi laporan Excel VBA / Python.',
      points:
        lang === 'en'
          ? ['Automated QC control charts', 'Custom Python / Excel macros']
          : lang === 'zh'
          ? ['QC 控制图表生成', '定制 Python / Excel 工具']
          : ['Grafik kendali mutu QC otomatis', 'Skrip Python / Excel Macro custom'],
    },
    {
      icon: Globe,
      title:
        lang === 'en'
          ? 'B2B Profile & Internal SOP Portal'
          : lang === 'zh'
          ? '工业企业官网与内部门户'
          : 'Website B2B & Portal SOP Internal',
      desc:
        lang === 'en'
          ? 'Company website with B2B product catalog, RFQ forms, or internal employee document portal.'
          : lang === 'zh'
          ? '工业产品展示官网、询盘表单及内部文档门户。'
          : 'Website company profile perusahaan industri, katalog RFQ penawaran, & portal dokumen internal.',
      points:
        lang === 'en'
          ? ['Product specs & inquiry form', 'Role-based document access']
          : lang === 'zh'
          ? ['规格目录与询盘表', '分级权限文档查阅']
          : ['Katalog spesifikasi & form penawaran', 'Akses dokumen internal per divisi'],
    },
  ];

  const packages = [
    {
      name:
        lang === 'en'
          ? 'Data Tools & Automation'
          : lang === 'zh'
          ? '数据工具与报表自动化'
          : 'Tools Data & Automasi',
      badge: 'STARTER',
      price: 'Mulai Rp 750.000',
      desc:
        lang === 'en'
          ? 'Practical tools for SMEs, workshops, QC calculation sheets, or technical reports.'
          : lang === 'zh'
          ? '适合中小企业、车间及工程项目的轻量化报表与计算工具。'
          : 'Cocok untuk UKM manufaktur, bengkel, otomasi rekap Excel/Python, atau kebutuhan teknik.',
      popular: false,
      features: [
        'Dashboard Rekap Produksi / QC Interaktif',
        'Otomasi Laporan (Excel VBA / Python)',
        'Format Export PDF & Spreadsheet',
        'Panduan Penggunaan & Revisi',
      ],
    },
    {
      name:
        lang === 'en'
          ? 'Operational Web System'
          : lang === 'zh'
          ? '定制工业运营 Web 系统'
          : 'Sistem Web Operasional',
      badge: 'POPULER',
      price: 'Mulai Rp 2.500.000',
      desc:
        lang === 'en'
          ? 'Custom web dashboard for inventory control, maintenance logs, or production tracking.'
          : lang === 'zh'
          ? '适用于库存控制、维保台账或生产追踪的定制 Web 系统。'
          : 'Aplikasi web untuk kontrol stok gudang, jadwal maintenance, atau monitoring output produksi.',
      popular: true,
      features: [
        'Web Dashboard Akses HP & Desktop',
        'Hak Akses Admin, Operator & Manager',
        'Dukungan Barcode / QR & Export Laporan',
        'Setup Cloud Server & Domain',
        'Pendampingan Teknis 1 Bulan',
      ],
    },
    {
      name:
        lang === 'en'
          ? 'Custom Integration & IoT'
          : lang === 'zh'
          ? '定制集成与 IoT 方案'
          : 'Integrasi Custom & IoT',
      badge: 'CUSTOM',
      price: 'Sesuai Lingkup Proyek',
      desc:
        lang === 'en'
          ? 'Tailored integration connecting field sensors, internal approvals, and existing databases.'
          : lang === 'zh'
          ? '按需连接现场传感器、多级审批与现有数据库系统。'
          : 'Pengembangan khusus yang menghubungkan sensor lapangan, approval lintas bagian, atau sistem internal.',
      popular: false,
      features: [
        'Integrasi Sensor & Alert WhatsApp',
        'Portal Dokumen & Audit Trail Approval',
        'Penyesuaian Alur Kerja Lapangan',
        'Training Pemakaian untuk Tim',
      ],
    },
  ];

  return (
    <div className="space-y-14 pb-16">
      {/* Clean Industrial Header Banner */}
      <section className="bg-slate-900 text-white pt-10 sm:pt-14 pb-14 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800 border border-slate-700 text-amber-400 font-bold text-[11px] uppercase tracking-wider">
              <Factory className="w-3.5 h-3.5" />
              {t.ind_badge}
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight tracking-tight">
              {t.ind_hero_title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {t.ind_hero_subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={getWaUrl('Konsultasi Kebutuhan Industri')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition"
              >
                <MessageCircle className="w-4 h-4" /> {t.ind_cta_primary}
              </a>
              <a
                href="#paket-industri"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition"
              >
                <ArrowDown className="w-4 h-4 text-slate-400" /> {t.ind_cta_secondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            {t.ind_services_badge}
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
            {t.ind_services_title}
          </h2>
          <p className="text-slate-600 text-sm">
            {t.ind_services_desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((cap, idx) => {
            const IconComp = cap.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-slate-300 hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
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
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:text-amber-600 pt-1 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" /> Tanya via WhatsApp &rarr;
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Solution Packages */}
      <section id="paket-industri" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
        <div className="max-w-2xl space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            {t.ind_pkg_badge}
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
            {t.ind_pkg_title}
          </h2>
          <p className="text-slate-600 text-sm">
            {t.ind_pkg_desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`bg-white border rounded-2xl p-6 flex flex-col justify-between space-y-5 relative transition ${
                pkg.popular
                  ? 'border-amber-500 shadow-lg ring-1 ring-amber-500/30'
                  : 'border-slate-200 hover:shadow-md'
              }`}
            >
              <div className="space-y-4">
                <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded uppercase ${pkg.popular ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                  {pkg.badge}
                </span>

                <div>
                  <h3 className="font-heading font-bold text-lg text-slate-900">{pkg.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{pkg.desc}</p>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">Estimasi Biaya</span>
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
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                <MessageCircle className="w-4 h-4" /> Konsultasi WA
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
