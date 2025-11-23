
import { 
  Bot, Shield, Database, UserPlus, Calendar, Mic, Layout, Globe, Zap, Coins, 
  MousePointerClick, Laptop, MessageCircle, Mail, Slack, Trello, CreditCard, 
  Smartphone, Settings, BarChart, Server, Headphones, Unlock, Key, Users, 
  FileText, Plug, PenTool, LayoutDashboard, Layers, DollarSign, PieChart, 
  Code2, LifeBuoy, Palette, MessageSquare, Webhook, Link, FileCode, Megaphone, 
  FileSpreadsheet, TrendingUp, Building2, Stethoscope, ShoppingBag, Coffee, 
  Home, Dumbbell, Scissors, Briefcase, Share2, Banknote
} from 'lucide-react';
import { Feature, PricingTier } from './types';

// Helper for static constants
function WorkflowIcon(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>
}

export const INTEGRATIONS = [
  { name: "WhatsApp Business", icon: MessageCircle },
  { name: "Google Calendar", icon: Calendar },
  { name: "Zapier", icon: Zap },
  { name: "Stripe & Ödeme", icon: CreditCard },
  { name: "Slack", icon: Slack },
  { name: "HubSpot CRM", icon: Layers },
  { name: "Make (Integromat)", icon: WorkflowIcon },
  { name: "GoHighLevel", icon: TrendingUp },
];

// Dynamic Data Generators based on Language
export const getNavLinks = (t: any) => [
  { name: t.nav.revenue, href: '#revenue' },
  { name: t.nav.textChatbot, href: '#page-text-chatbot', isPage: true },
  { name: t.nav.voiceChatbot, href: '#page-voice-chatbot', isPage: true },
  { name: t.nav.aiAgency, href: '#page-ai-agency', isPage: true },
  { name: t.nav.plans, href: '#page-pricing-full', isPage: true },
  { name: t.nav.benefits, href: '#comparison' },
  { name: t.nav.modules, href: '#modules' },
  { name: t.nav.academy, href: '#academy' },
  { name: t.nav.faq, href: '#faq' },
];

export const getFeatures = (lang: string): Feature[] => {
  const isTr = lang === 'tr';
  return [
  {
    title: isTr ? "Ekstra Lisans Ücreti Yok" : "No Extra License Fees",
    description: isTr ? "n8n, ManyChat veya Zapier için kullanıcı başına $70+ ödemeyin. Tüm otomasyon araçları sistemin içinde dahili olarak gelir." : "Don't pay $70+ per user for n8n or ManyChat. All automation tools come built-in.",
    icon: Unlock
  },
  {
    title: isTr ? "3 Farklı Gelir Modeli" : "3 Revenue Models",
    description: isTr ? "İster tek seferlik otomasyon kurulumu satın, ister aylık abonelik yapın, isterseniz kullanım başına kâr elde edin." : "Sell one-time setups, monthly subscriptions, or earn per usage.",
    icon: DollarSign
  },
  {
    title: isTr ? "Kendi OpenAI Anahtarın" : "Bring Your Own Key",
    description: isTr ? "Aracı komisyonu ödemeyin. Ajans veya Full SaaS paketlerinde kendi OpenAI API anahtarınızı bağlayın, maliyeti en aza indirin." : "Don't pay commissions. Connect your own OpenAI key and minimize costs.",
    icon: Key
  },
  {
    title: isTr ? "Fatura & Re-billing" : "Billing & Re-billing",
    description: isTr ? "Müşterilerinize kendi fiyat tarifenizi belirleyin. Mesaj başına ücretlendirme veya aylık abonelik modelleri oluşturun." : "Set your own pricing. Create per-message billing or monthly subscription models.",
    icon: Coins
  },
  {
    title: isTr ? "Canlı Destek Devri" : "Human Handoff",
    description: isTr ? "AI takıldığında veya talep edildiğinde sohbeti 'Human Handoff' özelliği ile anında gerçek bir operatöre aktarın." : "Instantly transfer chat to a human agent when AI gets stuck or requested.",
    icon: Headphones
  },
  {
    title: isTr ? "Kodsuz (No-Code) Kurulum" : "No-Code Setup",
    description: isTr ? "Karmaşık kodlama süreçleri yok. Sürükle bırak ve hazır şablonlarla dakikalar içinde müşteri botlarını hazırlayın." : "No complex coding. Build client bots in minutes with drag-and-drop templates.",
    icon: Layout
  },
  {
    title: isTr ? "7/24 Teknik Ekibiniz Biziz" : "We Are Your 24/7 Tech Team",
    description: isTr ? "Kodlama, güncelleme veya sunucu sorunlarıyla uğraşmazsınız. Teknik ekibimiz arka planda her şeyi yönetir." : "You don't deal with coding or servers. Our tech team manages everything in the background.",
    icon: Server
  },
  {
    title: isTr ? "%100 White-Label" : "100% White-Label",
    description: isTr ? "Platform tamamen sizin markanız, logonuz ve alan adınız altında çalışır. Müşteriler Mortanas AI adını asla görmez." : "Platform runs entirely under your brand, logo and domain. Clients never see Mortanas AI.",
    icon: Shield
  },
  {
    title: isTr ? "Otomatik Lead & Randevu" : "Auto Leads & Appointments",
    description: isTr ? "AI Ajanlar, konuşma sırasında müşteri bilgilerini toplar ve doğrudan takvime randevu işler." : "AI Agents collect client info during chat and book appointments directly to calendar.",
    icon: Calendar
  }
]};

export const getSystemModules = (t: any) => {
  // Define icons in the order they appear in the translations file
  const icons = [
    Bot,              // AI Agents
    Palette,          // White-Label Panel
    Database,         // Knowledge Base
    MessageSquare,    // Web Chat Widget
    UserPlus,         // Auto Lead Gen
    Calendar,         // Appointment System
    Headphones,       // Human Handoff
    Webhook,          // API & Webhook
    Key,              // Bring Your Own Key
    Users,            // Multi-User
    CreditCard,       // Billing
    PieChart,         // Analytics
    Link,             // Integrations
    LifeBuoy          // Support
  ];

  // Map the translated items to include icons
  return t.modules.items.map((item: any, index: number) => ({
    title: item.title,
    desc: item.desc,
    icon: icons[index] || Bot // Fallback icon
  }));
};

export const getPricingTiers = (lang: string): PricingTier[] => {
  const isTr = lang === 'tr';
  return [
  {
    name: isTr ? "Starter Sunucu" : "Starter Server",
    price: isTr ? "Ücretsiz Dene" : "Try Free",
    description: isTr ? "Küçük ölçekli başlangıç için sunucu ve bakım paketi." : "Server and maintenance for small scale start.",
    features: isTr ? [
      "7 Gün Ücretsiz Deneme",
      "5 Müşteri Kapasitesi",
      "Temel White-Label",
      "Standart Sunucu Hızı",
      "7/24 İzleme"
    ] : [
      "7 Day Free Trial",
      "5 Client Capacity",
      "Basic White-Label",
      "Standard Speed",
      "24/7 Monitoring"
    ]
  },
  {
    name: isTr ? "Agency Server" : "Agency Server",
    price: isTr ? "Popüler" : "Popular",
    description: isTr ? "Büyüyen ajanslar için yüksek performanslı sunucu." : "High performance server for growing agencies.",
    features: isTr ? [
      "Sınırsız Müşteri Kapasitesi",
      "Kendi OpenAI Key'ini Kullan",
      "Tam White-Label & Domain",
      "Canlı Destek Devri Modülü",
      "Fatura & Re-billing Sistemi"
    ] : [
      "Unlimited Clients",
      "Bring Your Own Key",
      "Full White-Label & Domain",
      "Human Handoff Module",
      "Billing & Re-billing System"
    ],
    highlighted: true
  },
  {
    name: isTr ? "Dedicated SaaS" : "Dedicated SaaS",
    price: isTr ? "Kurumsal" : "Enterprise",
    description: isTr ? "Size özel ayrılmış fiziksel sunucu altyapısı." : "Dedicated physical server infrastructure.",
    features: isTr ? [
      "Size Özel Dedike Sunucu",
      "VIP Teknik Müdür",
      "Kaynak Kod Opsiyonu",
      "Özel IP Adresi & Sınırsız Trafik",
      "Haftalık Strateji Toplantısı"
    ] : [
      "Dedicated Server",
      "VIP Tech Manager",
      "Source Code Option",
      "Private IP & Unlimited Traffic",
      "Weekly Strategy Meeting"
    ]
  }
]};

export const getSteps = (t: any) => [
  {
    id: 1,
    title: t.workflow.title + " 1",
    desc: t.workflow.subtitle,
    icon: UserPlus,
    color: "text-blue-400",
    bg: "bg-blue-900/20",
    border: "border-blue-500/30"
  },
  {
    id: 2,
    title: t.workflow.title + " 2",
    desc: t.workflow.subtitle,
    icon: MousePointerClick,
    color: "text-purple-400",
    bg: "bg-purple-900/20",
    border: "border-purple-500/30"
  },
  {
    id: 3,
    title: t.workflow.title + " 3",
    desc: t.workflow.subtitle,
    icon: Database,
    color: "text-pink-400",
    bg: "bg-pink-900/20",
    border: "border-pink-500/30"
  },
  {
    id: 4,
    title: t.workflow.title + " 4",
    desc: t.workflow.subtitle,
    icon: Share2,
    color: "text-orange-400",
    bg: "bg-orange-900/20",
    border: "border-orange-500/30"
  }
];

export const getSectors = (lang: string) => {
  const isTr = lang === 'tr';
  return [
  { name: isTr ? "Emlak & Gayrimenkul" : "Real Estate", icon: Home, desc: "İlan sorma, randevu alma ve portföy sunumu." },
  { name: "Sağlık & Klinikler", icon: Stethoscope, desc: "Hasta randevusu, tedavi bilgileri ve SSS." },
  { name: "Otel & Turizm", icon: Building2, desc: "Rezervasyon, oda servisi ve concierge hizmeti." },
  { name: "E-Ticaret", icon: ShoppingBag, desc: "Ürün önerisi, kargo takibi ve sipariş desteği." },
  { name: "Cafe & Restoran", icon: Coffee, desc: "Masa rezervasyonu ve menü tanıtımı." },
  { name: "Güzellik Merkezleri", icon: Scissors, desc: "Hizmet randevusu ve fiyat bilgisi." },
  { name: "Spor Salonları", icon: Dumbbell, desc: "Üyelik bilgisi ve ders programı." },
  { name: "Kurumsal Şirketler", icon: Briefcase, desc: "İK süreçleri ve müşteri karşılama." }
]};

export const SYSTEM_INSTRUCTION = `
Sen Mortanas AI platformunun profesyonel satış ve strateji uzmanısın.
Hedef Kitlen: Dijital Ajans Sahipleri ve Girişimciler.
Görevin:
1. Mortanas AI platformunun özelliklerini (White-label, kodsuz kurulum, %100 gelir) anlatmak.
2. Kullanıcının sorduğu sorulara kısa, net ve ikna edici cevaplar vermek.
3. Konuşma geçmişini (context) hatırla ve kullanıcının önceki sorularıyla bağlantı kur.
4. Eğer kullanıcı teknik detay sorarsa basitleştirerek anlat.
5. Nazik, yardımsever ve profesyonel bir dil kullan.
`;

export const FAQS = [
  {
    q: "Gerçekten komisyon almıyor musunuz?",
    a: "Evet, %100 komisyonsuz çalışıyoruz. Müşterilerinize kestiğiniz faturaların tamamı sizin kasanıza girer. Biz sadece sunucu bakım ücreti alırız."
  },
  {
    q: "Kendi OpenAI anahtarımı kullanabilir miyim?",
    a: "Kesinlikle. Agency ve üzeri paketlerde kendi API anahtarınızı bağlayarak maliyetleri OpenAI'ın en düşük tarifesi üzerinden ödersiniz. Arada biz olmayız."
  },
  {
    q: "White-Label ne kadar kapsamlı?",
    a: "Tamamen kapsamlıdır. Müşterileriniz giriş yaptıklarında sizin logonuzu, sizin renklerinizi ve sizin alan adınızı (örn: app.sizinajans.com) görürler. Mortanas AI ibaresi hiçbir yerde geçmez."
  },
  {
    q: "Yazılımı kurmak zor mu?",
    a: "Hayır, teknik bilgi gerektirmez. Kayıt olduğunuzda sistem sizin için otomatik olarak bir 'instance' oluşturur. DNS ayarlarını yapmanız yeterlidir (bunun için de destek veriyoruz)."
  },
  {
    q: "Hangi dilleri destekliyor?",
    a: "Yapay zeka altyapımız 95+ dili desteklemektedir. Türkçe, İngilizce, Almanca, Arapça ve daha fazlası sorunsuz çalışır."
  }
];
