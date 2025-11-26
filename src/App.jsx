import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, User, ShoppingBag, Code, Smartphone, BarChart, CheckCircle, Menu, X, Send, Sparkles, ArrowRight, 
  Monitor, Globe, Layout, Facebook, Instagram, Youtube, Twitter, MapPin, Phone, Mail, FileText, Star, Users, 
  Clock, Shield, HelpCircle, ChevronDown, ChevronUp, ClipboardList, PenTool, Rocket, Headphones, Zap, 
  AlertTriangle, Check, Cpu, Filter, TrendingUp
} from 'lucide-react';

// --- Configuration & Data ---
const IMG_ONEPAGE = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000"; 
const IMG_5PAGES = "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000"; 
const IMG_BLOG = "https://images.unsplash.com/photo-1499750310159-5a814c6c736b?auto=format&fit=crop&q=80&w=1000";    

const PACKAGES = [
  {
    id: 1,
    title: "เว็บไซต์หน้าเดียว (Onepage)",
    price: "5,900",
    description: "เน้นข้อมูลกระชับ เหมาะสำหรับ SMEs และ Startup",
    image: IMG_ONEPAGE,
    features: ["ดีไซน์ทันสมัย โฟกัส Conversion", "Responsive Design 100%", "ติดตั้ง SSL Certificate ฟรี", "รูปภาพฟรีจาก Stock Photo"]
  },
  {
    id: 2,
    title: "เว็บไซต์ 5 หน้าเต็ม (Full 5 Pages)",
    price: "12,900",
    description: "มาพร้อม 5 หน้าหลัก สร้างความน่าเชื่อถือครบถ้วน",
    image: IMG_5PAGES,
    features: ["5 หน้าหลัก (Home, About, Service, etc.)", "ฟรี Domain & Hosting 1 ปี", "ติดตั้ง Google Analytics & Basic SEO", "ระบบฟอร์มติดต่อส่งเข้าอีเมล"]
  },
  {
    id: 3,
    title: "เว็บไซต์พร้อมระบบบล็อก (Blog System)",
    price: "19,900",
    description: "สำหรับองค์กรที่ต้องการทำ Content Marketing ต่อเนื่อง",
    image: IMG_BLOG,
    features: ["ทุกคุณสมบัติของแพ็กเกจ 5 หน้า", "ติดตั้งระบบจัดการเนื้อหา (CMS)", "ระบบบทความ/บล็อก จัดการง่าย", "Training การใช้งานระบบ CMS"]
  }
];

const SERVICES = [
  { icon: <Code size={40} className="text-emerald-400" />, title: "Custom Development", desc: "บริการเขียนโค้ดและพัฒนาระบบตามความต้องการขององค์กร" },
  { icon: <Smartphone size={40} className="text-emerald-400" />, title: "Responsive Design", desc: "รองรับการแสดงผลทุกหน้าจอ ทั้งมือถือ แท็บเล็ต และคอมพิวเตอร์" },
  { icon: <BarChart size={40} className="text-emerald-400" />, title: "SEO Services", desc: "ปรับปรุงเว็บไซต์ให้ติดอันดับการค้นหาบน Google เพิ่มโอกาสทางธุรกิจ" }
];

const WORKFLOW = [
   { step: "01", title: "รับบรีฟ & วางแผน", desc: "วิเคราะห์ธุรกิจและวางโครงสร้างเว็บไซต์ (Sitemap)", icon: <ClipboardList size={32} /> },
   { step: "02", title: "ออกแบบ & พัฒนา", desc: "ออกแบบ UI/UX และเขียนโค้ดด้วยเทคโนโลยีล่าสุด", icon: <PenTool size={32} /> },
   { step: "03", title: "ตรวจสอบ & ส่งมอบ", desc: "ทดสอบระบบ (QC) ก่อนนำขึ้น Server จริง", icon: <Rocket size={32} /> },
   { step: "04", title: "บริการหลังการขาย", desc: "ดูแลความปลอดภัยและแก้ไขปัญหาฟรี 1 ปีเต็ม", icon: <Headphones size={32} /> }
];

const PORTFOLIO_ITEMS = [
  { id: 1, category: "E-COMMERCE", title: "Minimalist Furniture Store", icon: <Layout size={64} /> },
  { id: 2, category: "CORPORATE", title: "Tech Solutions Agency", icon: <Globe size={64} /> },
  { id: 3, category: "WEB APP", title: "Food Delivery Dashboard", icon: <Smartphone size={64} /> },
  { id: 4, category: "CORPORATE", title: "Law Firm Professional", icon: <Shield size={64} /> },
  { id: 5, category: "E-COMMERCE", title: "Organic Shop Online", icon: <ShoppingBag size={64} /> },
];

const TESTIMONIALS = [
  { id: 1, name: "คุณสมชาย", role: "CEO, Logistic Co.", text: "เคยลองใช้ AI ทำเว็บเองแล้วติดปัญหาแก้โค้ดไม่ได้ มาที่นี่จบปัญหาเลยครับ", rating: 5 },
  { id: 2, name: "คุณหญิง", role: "Owner, Fashion Brand", text: "ดีกว่าทำเองเยอะค่ะ ได้เว็บที่เป็นแบรนด์เราจริงๆ ไม่ใช่ Template ซ้ำๆ", rating: 5 },
  { id: 3, name: "คุณเอก", role: "Marketing Director", text: "ระบบหลังบ้านใช้งานง่ายมาก ตอบโจทย์คนไทยจริงๆ", rating: 4 },
];

const FAQS = [
  { q: "ใช้เวลานานเท่าไหร่ในการทำเว็บไซต์?", a: "Package เริ่มต้นใช้เวลา 7-14 วัน ส่วนเว็บองค์กรขนาดใหญ่ 30-45 วันครับ" },
  { q: "มีบริการดูแลหลังการขายไหม?", a: "ดูแลฟรี 1 ปีเต็ม หากเกิดปัญหาการใช้งาน แก้ไขให้ทันทีครับ" },
  { q: "เว็บไซต์รองรับมือถือไหม?", a: "แน่นอนครับ ทุกเว็บไซต์รองรับ Responsive Design 100%" },
];

const PORTFOLIO_CATEGORIES = ["ทั้งหมด", "E-Commerce", "Corporate", "Web App"];

// --- Helper Components ---
const RevealOnScroll = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

function MessageCircleIcon({size, className}) {
  return (
     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
     </svg>
  );
}

// --- Page Sections ---

const HomeSection = ({ navigateTo }) => (
  <>
    {/* Hero Section */}
    <section className="relative bg-gradient-to-br from-black via-[#002b00] to-[#00b367] overflow-hidden border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <RevealOnScroll>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-900/30 text-emerald-400 text-sm font-medium border border-emerald-800/50 backdrop-blur-sm hover:bg-emerald-900/50 transition-colors duration-300 cursor-default select-none">
                <Sparkles size={16} className="mr-2 animate-pulse" />
                มืออาชีพที่เข้าใจคุณ มากกว่า AI
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={200}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                IDeasprompt <br />
                <span className="text-emerald-400">เลิกเสียเวลากับเว็บสำเร็จรูป</span>
              </h1>
            </RevealOnScroll>
            <RevealOnScroll delay={400}>
              <p className="text-lg text-gray-300 max-w-lg">
                หยุดเสี่ยงกับการใช้ AI สร้างเว็บที่หน้าตาซ้ำใครและแก้ไขยาก ให้ทีมงานมืออาชีพดูแลคุณด้วยดีไซน์ที่เป็นเอกลักษณ์ พร้อมระบบที่ปรับแต่งได้ 100%
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={600}>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => navigateTo('packages')} className="px-8 py-3 bg-emerald-600 text-white rounded-md font-medium hover:bg-emerald-500 transition-all duration-300 shadow-lg hover:shadow-emerald-500/50 hover:scale-105 transform text-center">
                  ดูแพ็คเกจราคา
                </button>
                <button onClick={() => navigateTo('contact')} className="px-8 py-3 bg-white/10 text-white border border-white/20 rounded-md font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 transform text-center backdrop-blur-sm">
                  ปรึกษาฟรี
                </button>
              </div>
            </RevealOnScroll>
          </div>

          {/* Hero Illustration */}
          <div className="relative hidden md:block group rounded-xl p-4">
            {/* Floating Elements */}
            <div className="absolute top-0 right-0 z-30 transform translate-x-4 -translate-y-4 transition-transform duration-500 group-hover:-translate-y-6">
               <div className="bg-gray-800 border border-emerald-500/30 p-3 rounded-lg shadow-xl flex items-center gap-3 backdrop-blur-md">
                  <div className="bg-emerald-500/20 p-2 rounded-full">
                     <TrendingUp size={20} className="text-emerald-400" />
                  </div>
                  <div>
                     <div className="text-[10px] text-gray-400 uppercase font-bold">Growth</div>
                     <div className="text-sm font-bold text-white">+128%</div>
                  </div>
               </div>
            </div>
            <div className="absolute bottom-12 -right-6 z-30 transform transition-transform duration-500 group-hover:translate-x-2">
               <div className="bg-gray-900/90 border border-gray-700 p-4 rounded-lg shadow-2xl backdrop-blur-md">
                  <div className="flex gap-1.5 mb-2">
                     <div className="w-2 h-2 rounded-full bg-red-500"></div>
                     <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                     <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-1">
                     <div className="h-1.5 w-24 bg-emerald-500/40 rounded"></div>
                     <div className="h-1.5 w-16 bg-gray-600 rounded"></div>
                  </div>
               </div>
            </div>

            {/* Main Card with Running Light */}
            <div className="relative rounded-xl z-10">
               <div className="absolute -inset-[3px] rounded-xl overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(transparent_0deg_270deg,#00b367_360deg)] animate-spin" style={{ animationDuration: '4s' }}></div>
               </div>
               <div className="absolute inset-[1px] bg-gray-900 rounded-xl z-0"></div>
               <div className="relative bg-gray-800/50 rounded-xl p-6 md:p-8 aspect-video flex items-center justify-center overflow-hidden border border-gray-700/30 backdrop-blur-sm transition-transform duration-500 hover:scale-[1.01] z-10">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                  <div className="w-full h-full flex flex-col gap-4">
                     <div className="h-8 bg-gray-900/80 rounded-md w-full shadow-sm flex items-center px-4 gap-2 border border-gray-700">
                        <div className="w-2 h-2 rounded-full bg-red-500/50 group-hover:bg-red-500 transition-colors"></div>
                        <div className="w-2 h-2 rounded-full bg-yellow-500/50 group-hover:bg-yellow-500 transition-colors"></div>
                        <div className="w-2 h-2 rounded-full bg-green-500/50 group-hover:bg-green-500 transition-colors"></div>
                     </div>
                     <div className="flex gap-4 h-full">
                        <div className="w-1/4 bg-gray-700/30 rounded-md shadow-sm h-full"></div>
                        <div className="w-3/4 flex flex-col gap-4">
                          <div className="h-1/2 bg-gray-900/80 rounded-md border border-gray-700 flex items-center justify-center relative overflow-hidden">
                              <div className="absolute inset-0 bg-emerald-500/5"></div>
                              <Monitor size={48} className="text-emerald-500/50 group-hover:text-emerald-400 transition-colors duration-500" />
                          </div>
                          <div className="h-1/2 flex gap-4">
                              <div className="w-1/2 bg-gray-700/30 rounded-md shadow-sm"></div>
                              <div className="w-1/2 bg-gray-700/30 rounded-md shadow-sm"></div>
                          </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Comparison Section */}
    <section className="py-20 bg-gray-900/30 border-y border-gray-800/50 backdrop-blur-sm">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-white mb-4">ทำไมจ้างเรา ถึงคุ้มกว่าทำเองด้วย AI?</h2>
               <p className="text-gray-400 max-w-2xl mx-auto">AI อาจจะเร็ว แต่ธุรกิจต้องการความยั่งยืนและความเป็นเอกลักษณ์ นี่คือสิ่งที่ IDeasprompt ให้คุณได้มากกว่า</p>
            </div>
          </RevealOnScroll>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
             <RevealOnScroll delay={200}>
               <div className="bg-gray-800/40 p-8 rounded-xl border border-gray-700 opacity-80 hover:opacity-100 hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="p-3 bg-gray-700/50 rounded-full"><Cpu size={24} className="text-gray-400" /></div>
                     <h3 className="text-xl font-bold text-gray-300">สร้างเว็บด้วย AI / Template ฟรี</h3>
                  </div>
                  <ul className="space-y-4">
                     <li className="flex items-start gap-3 text-gray-400"><AlertTriangle size={20} className="text-orange-500/70 mt-1 flex-shrink-0" /><span>ดีไซน์ซ้ำๆ ขาดเอกลักษณ์ ไม่น่าจดจำ</span></li>
                     <li className="flex items-start gap-3 text-gray-400"><AlertTriangle size={20} className="text-orange-500/70 mt-1 flex-shrink-0" /><span>ปรับแต่งยาก หากต้องการฟีเจอร์เฉพาะทาง</span></li>
                     <li className="flex items-start gap-3 text-gray-400"><AlertTriangle size={20} className="text-red-500/70 mt-1 flex-shrink-0" /><span><b>ไม่มีคนดูแล</b> เว็บล่มหรือโดนแฮ็ก ต้องแก้เอง</span></li>
                  </ul>
               </div>
             </RevealOnScroll>
             <RevealOnScroll delay={400}>
               <div className="bg-gray-800/60 p-8 rounded-xl border-2 border-emerald-500/30 shadow-xl shadow-emerald-900/10 relative overflow-hidden backdrop-blur-md transform hover:-translate-y-2 hover:shadow-emerald-500/20 transition-all duration-300">
                  <div className="absolute top-0 right-0 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-bl-md">RECOMMENDED</div>
                  <div className="flex items-center gap-3 mb-6">
                     <div className="p-3 bg-emerald-900/30 rounded-full"><Users size={24} className="text-emerald-400" /></div>
                     <h3 className="text-xl font-bold text-white">ทีมงาน IDeasprompt ดูแล</h3>
                  </div>
                  <ul className="space-y-4">
                     <li className="flex items-start gap-3 text-gray-300"><CheckCircle size={20} className="text-emerald-500 mt-1 flex-shrink-0" /><span><b>Unique Design:</b> ออกแบบใหม่ตาม Brand Identity</span></li>
                     <li className="flex items-start gap-3 text-gray-300"><CheckCircle size={20} className="text-emerald-500 mt-1 flex-shrink-0" /><span><b>Custom Logic:</b> รองรับระบบซับซ้อน เชื่อมต่อ API อิสระ</span></li>
                     <li className="flex items-start gap-3 text-gray-300"><CheckCircle size={20} className="text-emerald-500 mt-1 flex-shrink-0" /><span><b>Real Human Support:</b> มีทีมงานคนไทยดูแลตลอด</span></li>
                  </ul>
               </div>
             </RevealOnScroll>
          </div>
       </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-20 bg-transparent">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
             <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-white mb-4">ทำไมต้องเลือก IDeasprompt?</h2>
             </div>
          </RevealOnScroll>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { icon: <PenTool size={24}/>, title: "Custom 100%", desc: "ไม่ใช้ Template โหลๆ เราสร้างสรรค์งานใหม่ให้คุณโดยเฉพาะ" },
               { icon: <Shield size={24}/>, title: "ความปลอดภัยสูง", desc: "ติดตั้ง SSL และระบบป้องกันที่ AI Free Version ไม่มีให้" },
               { icon: <Search size={24}/>, title: "SEO Friendly", desc: "วางโครงสร้างเว็บให้ถูกหลัก Google ติดหน้าแรกได้ง่ายขึ้น" },
               { icon: <Headphones size={24}/>, title: "ดูแลตลอด 24 ชม.", desc: "มีปัญหาทักหาคนได้จริง ไม่ต้องคุยกับ Chatbot วนไปมา" }
             ].map((item, idx) => (
               <RevealOnScroll key={idx} delay={idx * 200}>
                 <div className="p-6 bg-gray-800/40 rounded-xl hover:bg-gray-700/40 border border-gray-700/50 hover:border-emerald-500/50 transition-all duration-300 group backdrop-blur-sm hover:-translate-y-2 hover:shadow-xl h-full">
                   <div className="w-12 h-12 bg-gray-700/50 rounded-lg shadow-sm flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-emerald-900/30">
                       {item.icon}
                   </div>
                   <h3 className="text-lg font-bold mb-2 text-white group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                   <p className="text-gray-400 text-sm">{item.desc}</p>
                 </div>
               </RevealOnScroll>
             ))}
          </div>
       </div>
    </section>

    {/* Portfolio Preview with Filter */}
    <PortfolioPreviewSection navigateTo={navigateTo} />

    {/* Online Service Banner */}
    <section className="py-12 bg-transparent">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="bg-gradient-to-br from-[#002b00] to-[#00b367] rounded-2xl p-8 md:p-12 text-white relative overflow-hidden border border-emerald-800/50 shadow-2xl shadow-emerald-900/50 backdrop-blur-md hover:shadow-emerald-500/30 transition-shadow duration-500">
               <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">บริการออนไลน์ ครอบคลุมทั่วไทย</h2>
                    <p className="text-emerald-100 mb-8">เราพร้อมให้บริการคุณผ่านช่องทางออนไลน์อย่างเต็มรูปแบบ สะดวก รวดเร็ว ไร้ขีดจำกัด</p>
                    <button onClick={() => navigateTo('contact')} className="bg-white text-[#002b00] px-6 py-2 rounded-md font-bold hover:bg-emerald-50 hover:scale-105 transform transition-all shadow-lg">ติดต่อทีมงาน</button>
                  </div>
                  <div className="hidden md:flex justify-end">
                     <div className="relative w-64 h-48">
                        <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                        <div className="relative bg-white/10 rounded-lg border border-white/20 p-4 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 backdrop-blur-sm">
                           <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                              <div>
                                 <div className="h-2 w-24 bg-white/20 rounded-sm"></div>
                                 <div className="h-2 w-16 bg-white/10 rounded-sm mt-1"></div>
                              </div>
                           </div>
                           <div className="h-20 bg-white/10 rounded-md mb-2"></div>
                           <div className="h-2 w-full bg-white/10 rounded-sm"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </RevealOnScroll>
       </div>
    </section>

    {/* Testimonials & FAQ */}
     <section className="py-20 bg-transparent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <RevealOnScroll>
              <h2 className="text-3xl font-bold mb-12 text-center">เสียงตอบรับจากลูกค้า</h2>
           </RevealOnScroll>
           <div className="grid md:grid-cols-3 gap-8 mb-20">
              {TESTIMONIALS.map((item, idx) => (
                 <RevealOnScroll key={item.id} delay={idx * 200}>
                   <div className="bg-gray-800/40 p-8 rounded-xl border border-gray-700/50 backdrop-blur-sm hover:-translate-y-2 hover:border-emerald-500/30 hover:shadow-lg transition-all duration-300 h-full">
                      <div className="flex gap-1 text-yellow-500 mb-4">
                         {[...Array(item.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                      <p className="text-gray-300 mb-6 leading-relaxed">"{item.text}"</p>
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 bg-gray-700/50 rounded-full flex items-center justify-center font-bold text-white border border-emerald-500/20">
                            {item.name[0]}
                         </div>
                         <div>
                            <div className="font-bold text-sm">{item.name}</div>
                            <div className="text-xs text-emerald-400">{item.role}</div>
                         </div>
                      </div>
                   </div>
                 </RevealOnScroll>
              ))}
           </div>
           
           <FaqSection />
        </div>
     </section>
  </>
);

// Separate Components to avoid re-mounting issues and state loss
const PortfolioPreviewSection = ({ navigateTo }) => {
  const [portfolioCategory, setPortfolioCategory] = useState("ทั้งหมด");
  const filteredPortfolio = portfolioCategory === "ทั้งหมด" 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category.toUpperCase().replace("-", "") === portfolioCategory.toUpperCase().replace("-", ""));

  return (
    <section className="py-20 bg-gray-800/20 border-y border-gray-800/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">ผลงานล่าสุดของเรา</h2>
              <p className="text-gray-400">ตัวอย่างโปรเจกต์ที่เราได้ส่งมอบความสำเร็จให้กับลูกค้า</p>
            </div>
          </div>
        </RevealOnScroll>
        
        <div className="grid lg:grid-cols-4 gap-12">
          <div className="lg:col-span-3">
            <RevealOnScroll>
              <div className="grid md:grid-cols-2 gap-8">
                {filteredPortfolio.length > 0 ? (
                  filteredPortfolio.map((item) => (
                    <div key={item.id} onClick={() => navigateTo('portfolio')} className="group cursor-pointer h-full animate-in fade-in zoom-in duration-300">
                      <div className="bg-gray-800/50 rounded-xl aspect-[4/3] mb-4 overflow-hidden relative shadow-lg hover:shadow-emerald-500/20 transition-all duration-500 border border-gray-700/50 hover:border-emerald-500/50 backdrop-blur-sm hover:-translate-y-2">
                        <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/60 transition-colors duration-500 flex items-center justify-center">
                          <div className="bg-gray-800 p-3 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-lg text-white hover:bg-emerald-600 hover:scale-110">
                            <ArrowRight size={20} className="text-emerald-400 group-hover:text-white" />
                          </div>
                        </div>
                        <div className="w-full h-full flex items-center justify-center text-gray-600 bg-gray-800/50 group-hover:scale-110 transition-transform duration-700">
                          {item.icon}
                        </div>
                      </div>
                      <div className="text-xs text-emerald-400 font-bold mb-1 group-hover:text-emerald-300 transition-colors">{item.category}</div>
                      <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-gray-500 text-center py-12">ไม่พบข้อมูลในหมวดหมู่นี้</div>
                )}
              </div>
            </RevealOnScroll>
            
            <div className="mt-12 text-center lg:text-left">
              <button onClick={() => navigateTo('portfolio')} className="text-emerald-400 font-medium hover:text-emerald-300 inline-flex items-center gap-1 hover:underline transition-all duration-300 hover:scale-105">
                ดูผลงานทั้งหมด <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <RevealOnScroll delay={300}>
              <div className="bg-gray-800/40 p-6 rounded-xl border border-gray-700/50 backdrop-blur-sm sticky top-24">
                <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                  <Filter size={20} className="text-emerald-400" /> เลือกหมวดหมู่
                </h3>
                <div className="flex flex-col space-y-2">
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setPortfolioCategory(cat)}
                      className={`text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-between group ${
                        portfolioCategory === cat 
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20" 
                        : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
                      }`}
                    >
                      <span>{cat}</span>
                      {portfolioCategory === cat && <CheckCircle size={16} className="text-white" />}
                    </button>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <div className="max-w-3xl mx-auto">
      <RevealOnScroll>
        <h2 className="text-3xl font-bold mb-8 text-center text-white">คำถามที่พบบ่อย</h2>
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="border border-gray-800 rounded-lg overflow-hidden bg-gray-800/40 backdrop-blur-sm hover:border-gray-600 transition-colors">
              <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full flex justify-between items-center p-6 hover:bg-gray-800/50 transition-colors text-left">
                <span className={`font-medium ${openFaq === index ? 'text-emerald-400' : 'text-gray-200'}`}>{faq.q}</span>
                {openFaq === index ? <ChevronUp className="text-emerald-400"/> : <ChevronDown className="text-gray-400"/>}
              </button>
              {openFaq === index && (
                <div className="p-6 pt-0 text-gray-400 border-t border-gray-800 animate-in slide-in-from-top-2">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </div>
  );
};

const ServicesPage = ({ navigateTo }) => (
  <section className="py-20 bg-transparent min-h-[calc(100vh-400px)] animate-in slide-in-from-bottom-4 duration-500">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">บริการของเรา</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">เรามีทีมงานมืออาชีพที่พร้อมดูแลเว็บไซต์ของคุณในทุกมิติ ตั้งแต่การออกแบบไปจนถึงการทำการตลาด</p>
        </div>
      </RevealOnScroll>
      <div className="grid md:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => (
          <RevealOnScroll key={index} delay={index * 200}>
            <div className="bg-gray-800/50 p-8 rounded-xl shadow-lg hover:shadow-emerald-900/20 transition-all duration-300 border border-gray-700/50 group hover:border-emerald-500/30 backdrop-blur-sm hover:-translate-y-2 h-full">
              <div className="bg-gray-700/50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-emerald-900/30">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.desc}</p>
              <button onClick={() => navigateTo('contact')} className="inline-flex items-center mt-6 text-emerald-400 font-medium hover:text-emerald-300 transition-all hover:translate-x-1">
                สนใจบริการนี้ <ArrowRight size={16} className="ml-1" />
              </button>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  </section>
);

const PackagesPage = ({ navigateTo }) => (
  <section className="py-20 bg-transparent min-h-[calc(100vh-400px)] animate-in slide-in-from-bottom-4 duration-500">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">แพ็คเกจยอดนิยม</h2>
            <p className="text-gray-400">เลือกแพ็คเกจที่เหมาะสมกับขนาดธุรกิจของคุณ</p>
          </div>
        </div>
      </RevealOnScroll>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {PACKAGES.map((pkg, idx) => (
          <RevealOnScroll key={pkg.id} delay={idx * 200}>
            <div className="border border-gray-700/50 rounded-xl hover:border-emerald-500 transition-all duration-300 bg-gray-800/50 flex flex-col relative overflow-hidden group shadow-lg hover:shadow-emerald-900/20 backdrop-blur-sm hover:-translate-y-2 h-full">
              {pkg.id === 2 && (
                 <div className="absolute top-0 right-0 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-bl-md z-10 shadow-md">แนะนำ (RECOMMENDED)</div>
              )}
              <div className="h-48 overflow-hidden bg-gray-900 relative">
                 <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/0 transition-colors duration-500"></div>
                 <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{pkg.title}</h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-emerald-400">฿{pkg.price}</span>
                    <span className="text-gray-500 text-xs">/เริ่ม</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mb-6 min-h-[40px]">{pkg.description}</p>
                <div className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => navigateTo('contact')} className={`w-full py-2.5 rounded-md font-medium text-sm transition-all duration-300 transform hover:scale-[1.02] ${pkg.id === 2 ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg hover:shadow-emerald-500/30' : 'bg-gray-700 text-white hover:bg-gray-600 hover:text-emerald-300'}`}>
                  เลือกแพ็กเกจนี้
                </button>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
      {/* Workflow Section */}
      <div className="border-t border-gray-800 pt-16">
         <RevealOnScroll>
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-4">ขั้นตอนการทำงานมาตรฐาน</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">คุ้มค่ากว่าด้วยระบบการทำงานที่เป็นมืออาชีพ ตรวจสอบได้ทุกขั้นตอน</p>
           </div>
         </RevealOnScroll>
         <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-800 -z-10 transform translate-y-2"></div>
            {WORKFLOW.map((step, idx) => (
               <RevealOnScroll key={idx} delay={idx * 200}>
                 <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 shadow-sm hover:shadow-md transition-all text-center group relative hover:border-emerald-500/30 backdrop-blur-sm hover:-translate-y-2 h-full">
                    <div className="w-16 h-16 bg-gray-800/80 border-4 border-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-400 group-hover:scale-110 group-hover:border-emerald-500/30 transition-all z-10">
                       {step.icon}
                    </div>
                    <div className="inline-block bg-emerald-900/50 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-emerald-800/50">STEP {step.step}</div>
                    <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
                 </div>
               </RevealOnScroll>
            ))}
         </div>
         <RevealOnScroll delay={800}>
           <div className="mt-12 bg-gray-800/50 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-700/50 backdrop-blur-sm hover:border-emerald-500/20 transition-colors">
              <div className="flex items-center gap-4">
                 <div className="bg-gray-700/50 p-3 rounded-full shadow-sm text-emerald-400 animate-pulse"><Shield size={28} /></div>
                 <div>
                    <h4 className="font-bold text-lg text-white">รับประกันดูแลฟรี 1 ปีเต็ม!</h4>
                    <p className="text-gray-400 text-sm">หากเว็บไซต์มีปัญหา หรือต้องการแก้ไขข้อมูลเล็กน้อย เราทำให้ทันที</p>
                 </div>
              </div>
              <button onClick={() => navigateTo('contact')} className="whitespace-nowrap px-6 py-3 bg-emerald-600 text-white rounded-md font-bold hover:bg-emerald-500 shadow-lg hover:shadow-emerald-900/50 transition-all hover:scale-105">เริ่มโปรเจกต์กับเรา</button>
           </div>
         </RevealOnScroll>
      </div>
    </div>
  </section>
);

const PortfolioPage = ({ navigateTo }) => (
  <section className="py-20 bg-transparent min-h-[calc(100vh-400px)] animate-in slide-in-from-bottom-4 duration-500">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <h2 className="text-4xl font-bold text-white mb-12 text-center">ผลงานล่าสุด</h2>
        </RevealOnScroll>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {PORTFOLIO_ITEMS.map((item, idx) => (
             <RevealOnScroll key={item.id} delay={idx * 200}>
               <div className="group cursor-pointer h-full">
                  <div className="bg-gray-800/50 rounded-xl aspect-[4/3] mb-4 overflow-hidden relative shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-700/50 hover:border-emerald-500/30 backdrop-blur-sm hover:-translate-y-2">
                     <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/60 transition-colors flex items-center justify-center">
                        <div className="bg-gray-800 p-3 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg text-white hover:bg-emerald-600 hover:scale-110">
                           <ArrowRight size={20} className="text-emerald-400 group-hover:text-white" />
                        </div>
                     </div>
                     <div className="w-full h-full flex items-center justify-center text-gray-600 bg-gray-800/50 group-hover:scale-110 transition-transform duration-500">
                         {item.icon}
                     </div>
                  </div>
                  <div className="text-xs text-emerald-400 font-bold mb-1 group-hover:text-emerald-300 transition-colors">{item.category}</div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{item.title}</h3>
               </div>
             </RevealOnScroll>
           ))}
        </div>
    </div>
  </section>
);

const ContactPage = ({ formData, setFormData, submissionStatus, leadScore, handleSubmit }) => (
  <section className="py-20 bg-transparent min-h-[calc(100vh-400px)] animate-in slide-in-from-bottom-4 duration-500">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-8">
           <RevealOnScroll>
             <div>
                <h2 className="text-4xl font-bold text-white mb-4">ร่วมงานกับเรา</h2>
                <p className="text-gray-400">กรอกรายละเอียดโครงการของคุณ เราใช้ระบบ AI เพื่อวิเคราะห์ความต้องการและจัดลำดับความสำคัญ</p>
             </div>
           </RevealOnScroll>
           <div className="space-y-4">
              <RevealOnScroll delay={200}>
                <div className="flex items-start gap-4 group">
                   <div className="bg-gray-800/50 p-3 rounded-md shadow-sm border border-gray-700/50 backdrop-blur-sm group-hover:border-emerald-500/30 transition-colors"><Send size={24} className="text-emerald-400" /></div>
                   <div><h4 className="font-bold text-white">Email</h4><p className="text-gray-400 group-hover:text-emerald-400 transition-colors">tawan.l@windowslive.com</p></div>
                </div>
              </RevealOnScroll>
              <RevealOnScroll delay={400}>
                <div className="flex items-start gap-4 group">
                   <div className="bg-gray-800/50 p-3 rounded-md shadow-sm border border-gray-700/50 backdrop-blur-sm group-hover:border-emerald-500/30 transition-colors"><User size={24} className="text-emerald-400" /></div>
                   <div><h4 className="font-bold text-white">Office</h4><p className="text-gray-400 group-hover:text-emerald-400 transition-colors">ชั้น 12, อาคาร IDeasprompt Tower<br/>กรุงเทพมหานคร</p></div>
                </div>
              </RevealOnScroll>
           </div>
        </div>
        <RevealOnScroll delay={600}>
          <div className="bg-gray-800/60 p-8 rounded-xl shadow-xl border border-gray-700/50 backdrop-blur-md hover:shadow-emerald-500/10 transition-shadow duration-500">
             {submissionStatus === 'success' ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in duration-500">
                   <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30"><CheckCircle size={32} className="text-green-400" /></div>
                   <h3 className="text-2xl font-bold text-white">ส่งข้อมูลเรียบร้อย!</h3>
                   <p className="text-gray-400">ขอบคุณสำหรับข้อมูล ทีมงานจะติดต่อกลับภายใน 24 ชม.</p>
                   <div className="mt-8 bg-gray-900/50 p-6 rounded-lg border border-gray-700 text-left">
                      <div className="flex items-center gap-2 mb-3"><Sparkles size={18} className="text-purple-400" /><span className="text-sm font-bold text-purple-400 uppercase tracking-wider">AI Analysis Result</span></div>
                      <div className="flex justify-between items-center mb-2"><span className="text-gray-400">Lead Score:</span><span className="font-bold text-xl text-white">{leadScore.score}/100</span></div>
                      <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4"><div className="bg-gradient-to-r from-emerald-500 to-purple-500 h-2.5 rounded-full" style={{ width: `${leadScore.score}%` }}></div></div>
                      <div className="flex justify-between items-center"><span className="text-gray-400">Priority Level:</span><span className={`font-bold px-3 py-1 rounded-full text-sm ${leadScore.score > 80 ? 'bg-red-900/50 text-red-300 border border-red-800' : 'bg-blue-900/50 text-blue-300 border border-blue-800'}`}>{leadScore.priority}</span></div>
                   </div>
                   <button onClick={() => {setSubmissionStatus(null); setFormData({name:'', email:'', phone:'', description:''})}} className="text-emerald-400 font-medium hover:underline mt-4 block mx-auto">ส่งข้อความใหม่</button>
                </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-300">ชื่อ - นามสกุล</label>
                      <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-white placeholder-gray-400 backdrop-blur-sm hover:bg-gray-700" placeholder="ระบุชื่อของคุณ" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-300">เบอร์โทรศัพท์</label>
                      <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-white placeholder-gray-400 backdrop-blur-sm hover:bg-gray-700" placeholder="08x-xxx-xxxx" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-300">อีเมล</label>
                   <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-white placeholder-gray-400 backdrop-blur-sm hover:bg-gray-700" placeholder="example@company.com" />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-300">รายละเอียดโครงการ</label>
                   <textarea required rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-white placeholder-gray-400 backdrop-blur-sm hover:bg-gray-700" placeholder="อธิบายสิ่งที่คุณต้องการ..."></textarea>
                   <p className="text-xs text-gray-400 text-right">💡 AI จะช่วยวิเคราะห์ความเร่งด่วนจากข้อความนี้</p>
                </div>
                <button type="submit" disabled={submissionStatus === 'analyzing'} className={`w-full py-4 rounded-md font-bold text-white transition-all flex items-center justify-center gap-2 ${submissionStatus === 'analyzing' ? 'bg-gray-600 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/50 hover:scale-[1.02] hover:shadow-emerald-500/30'}`}>
                   {submissionStatus === 'analyzing' ? (<>Processing by AI...</>) : (<>ส่งข้อมูลโครงการ <Send size={18} /></>)}
                </button>
             </form>
             )}
          </div>
        </RevealOnScroll>
      </div>
    </div>
  </section>
);

// --- Main App ---
export default function App() {
  const [activePage, setActivePage] = useState('home'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigateTo = (page) => {
    setActivePage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // --- Form Logic ---
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', description: '' });
  const [submissionStatus, setSubmissionStatus] = useState(null); 
  const [leadScore, setLeadScore] = useState(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionStatus('analyzing');
    setTimeout(() => {
      const text = formData.description.toLowerCase();
      let score = 50; 
      let priority = "Normal";
      if (text.includes('ด่วน') || text.includes('urgent')) score += 20;
      if (text.includes('องค์กร') || text.includes('company')) score += 15;
      if (text.includes('งบ') || text.includes('budget')) score += 15;
      if (score > 80) priority = "High Potential 🔥";
      else if (score > 60) priority = "Medium Potential ✨";
      setLeadScore({ score, priority });
      setSubmissionStatus('success');
    }, 2000);
  };

  return (
    <div className="text-gray-100 min-h-screen flex flex-col bg-gradient-to-b from-gray-900 via-[#0a0a0a] to-[#051f1a]" style={{ fontFamily: "'Prompt', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap');`}</style>
      <nav className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800/50 sticky top-0 z-50 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform" onClick={() => navigateTo('home')}>
              <div className="w-8 h-8 bg-emerald-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20">I</div>
              <span className="font-bold text-xl tracking-tight text-white">IDeasprompt</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['services', 'packages', 'portfolio', 'contact'].map((page) => (
                <button key={page} onClick={() => navigateTo(page)} className={`text-sm font-medium transition-all duration-200 hover:scale-105 capitalize ${activePage === page ? 'text-emerald-400' : 'text-gray-300 hover:text-emerald-400'}`}>{page}</button>
              ))}
            </div>
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-emerald-400">{isMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900/95 border-t border-gray-800 p-4 space-y-4 backdrop-blur-md animate-in slide-in-from-top-5">
            {['services', 'packages', 'portfolio', 'contact'].map((page) => (
               <button key={page} onClick={() => navigateTo(page)} className="block w-full text-left text-gray-300 font-medium py-2 hover:text-emerald-400 capitalize">{page}</button>
            ))}
          </div>
        )}
      </nav>
      <main className="flex-grow relative">
        {activePage === 'home' && <HomeSection navigateTo={navigateTo} />}
        {activePage === 'services' && <ServicesPage navigateTo={navigateTo} />}
        {activePage === 'packages' && <PackagesPage navigateTo={navigateTo} />}
        {activePage === 'portfolio' && <PortfolioPage navigateTo={navigateTo} />}
        {activePage === 'contact' && <ContactPage formData={formData} setFormData={setFormData} submissionStatus={submissionStatus} leadScore={leadScore} handleSubmit={handleSubmit} />}
      </main>
      <footer className="bg-black/80 backdrop-blur-md text-white pt-16 pb-8 border-t border-gray-800/50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
               <div className="space-y-6">
                  <div className="flex items-center gap-2"><div className="text-3xl font-bold tracking-tighter uppercase">IDeasprompt</div></div>
                  <p className="text-gray-400 text-sm leading-relaxed">ถ้าคุณมองหาเว็บไซต์คุณภาพ เราคือคำตอบ IDeasprompt ผู้ให้บริการรับทำเว็บไซต์และแอพพลิเคชั่นครบวงจร</p>
                  <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-sm p-1.5 max-w-[120px] border border-gray-700/50 hover:border-emerald-500/50 transition-colors">
                     <div className="border-2 border-blue-500 rounded-sm px-1 text-[10px] font-bold text-blue-500">e-Tax</div>
                     <div className="text-[10px] text-gray-300 font-bold leading-tight">INVOICE<br/>& RECEIPT</div>
                  </div>
               </div>
               <div>
                  <h3 className="text-lg font-bold mb-6 text-white">เกี่ยวกับเรา</h3>
                  <ul className="space-y-3 text-gray-400 text-sm">
                     <li><button onClick={() => navigateTo('contact')} className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">ติดต่อเรา</button></li>
                     <li><button onClick={() => navigateTo('home')} className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">เกี่ยวกับเรา</button></li>
                     <li><a href="#" className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">ข้อกำหนดและเงื่อนไข</a></li>
                     <li><a href="#" className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">นโยบายความเป็นส่วนตัว</a></li>
                  </ul>
               </div>
               <div>
                  <h3 className="text-lg font-bold mb-6 text-white">บริการลูกค้า</h3>
                  <ul className="space-y-3 text-gray-400 text-sm">
                     <li><a href="#" className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">ขั้นตอนการทำงาน</a></li>
                     <li><a href="#" className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">การรับประกันระบบ</a></li>
                     <li><a href="#" className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">การยกเลิกสัญญาจ้าง</a></li>
                     <li><a href="#" className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">การชำระเงินและคืนเงิน</a></li>
                     <li><a href="#" className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block">เช็คสถานะงาน</a></li>
                  </ul>
               </div>
               <div>
                  <h3 className="text-lg font-bold mb-6 text-white">ติดต่อเรา</h3>
                  <div className="space-y-4 text-gray-400 text-sm">
                     <p>ชั้น 12, อาคาร IDeasprompt Tower<br/>กรุงเทพมหานคร 10110</p>
                     <p>โทรศัพท์: 02 105 4757</p>
                     <p>อีเมล: info@ideasprompt.com</p>
                     <div className="flex gap-4 pt-2">
                        <a href="#" className="bg-gray-800/50 p-2 rounded-full hover:bg-emerald-600 transition-all text-white border border-gray-700/50 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/20"><Facebook size={18} /></a>
                        <a href="#" className="bg-gray-800/50 p-2 rounded-full hover:bg-emerald-600 transition-all text-white border border-gray-700/50 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/20"><MessageCircleIcon size={18} /></a>
                        <a href="#" className="bg-gray-800/50 p-2 rounded-full hover:bg-emerald-600 transition-all text-white border border-gray-700/50 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/20"><Youtube size={18} /></a>
                         <a href="#" className="bg-gray-800/50 p-2 rounded-full hover:bg-emerald-600 transition-all text-white border border-gray-700/50 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/20"><Instagram size={18} /></a>
                     </div>
                  </div>
               </div>
            </div>
            <div className="border-t border-gray-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
               <div>Copyright © 2025 www.ideasprompt.com All rights reserved.</div>
               <div className="flex gap-6">
                  <a href="#" className="hover:text-white transition-colors">ข้อกำหนดและเงื่อนไข</a><span className="text-gray-700">|</span>
                  <a href="#" className="hover:text-white transition-colors">นโยบายความเป็นส่วนตัว</a><span className="text-gray-700">|</span>
                  <a href="#" className="hover:text-white transition-colors">การจัดการ Cookies</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}