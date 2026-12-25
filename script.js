/* ==========================================================================
   George Raafat Towadry — Portfolio Script
   Easy customization: Edit PORTFOLIO_PROJECTS below to swap images, titles,
   descriptions, and tools with your real client work anytime.
   ========================================================================== */

const PORTFOLIO_EMAIL = "business.photo1989@gmail.com";
const PLAYLIST_ID = "PLKf2ccm1glXM";

/* Real video reels from YouTube playlist: Own Heliopolis Schools (@georgeraafatvisuals) */
const SCHOOL_REELS = [
  { id: "dqItvj-p8Wk", title: "حفلة اكتوبر ناشيونال", duration: "1:57" },
  { id: "KGIfgv_0oQ0", title: "Academic Classrooms and Laboratories", duration: "0:54" },
  { id: "1_Qs4jZ6Wjo", title: "FIRST DAY OF SENIOR YEAR", duration: "1:09" },
  { id: "nuL1sNIud_4", title: "KG Interview 2", duration: "1:26" },
  { id: "-6sYMHTY59U", title: "KG Interview", duration: "1:23" },
  { id: "ZBTdT7lo57g", title: "PE American", duration: "2:11" },
  { id: "kGgbUkqk1Ak", title: "PE National", duration: "0:53" },
  { id: "Pwfwf9CDUz8", title: "British Y7 Math & Y7 Science Lab & Y1 English", duration: "0:55" }
];

const PORTFOLIO_PROJECTS = [
  {
    id: "cinema-reel",
    category: "video",
    featured: true,
    year: "2026",
    image: "assets/work-cinema.jpg",
    en: {
      categoryLabel: "VIDEO & FILM",
      title: "Midnight Drive — Commercial Direction & Edit",
      subtitle: "Cinematic lighting, rhythmic editing, and theatrical amber-teal color grade.",
      summary: "A showcase concept capturing commercial automotive storytelling — combining moody dusk cinematography, precision editing rhythm, sound design cues, and filmic grading for high-impact digital launches.",
      role: "Director of Photography, Lead Video Editor & Colorist",
      tools: "Premiere Pro · After Effects · AI Concept Boards",
      deliverables: "60s Hero Film · 15s Social Cutdowns · Thumbnail Suite"
    },
    ar: {
      categoryLabel: "فيديو وسينما",
      title: "قيادة منتصف الليل — إخراج ومونتاج إعلاني",
      subtitle: "إضاءة سينمائية، إيقاع مونتاج احترافي، وتدريج لوني دافئ بطابع فيلمي.",
      summary: "عمل استعراضي يجسد السرد البصري التجاري للسيارات — يجمع بين التصوير السينمائي وقت الغسق، والمونتاج الدقيق، وتصميم الإيقاع البصري والتلوين الفيلمي لإطلاقات رقمية مؤثرة.",
      role: "مدير تصوير، مونتير رئيسي ومصحح ألوان",
      tools: "Premiere Pro · After Effects · لوحات تصور بالذكاء الاصطناعي",
      deliverables: "فيلم رئيسي 60 ثانية · نسخ سوشيال 15 ثانية · صور مصغرة"
    }
  },
  {
    id: "editorial-photo",
    category: "photography",
    featured: false,
    year: "2026",
    image: "assets/work-photo.jpg",
    en: {
      categoryLabel: "PHOTOGRAPHY",
      title: "Chiaroscuro — Studio Still Life Series",
      subtitle: "Sculpted natural window light, texture study, and tonal restraint.",
      summary: "An editorial still-life series exploring light, shadow, and organic form. Shot with a minimalist studio setup to highlight natural textures and refined depth suitable for luxury publications and brand lookbooks.",
      role: "Photographer & Creative Director",
      tools: "Lightroom · Photoshop · Studio Lighting",
      deliverables: "12 High-Res Editorial Prints · Lookbook Plates"
    },
    ar: {
      categoryLabel: "تصوير فوتوغرافي",
      title: "كياروسكورو — سلسلة تصوير طبيعة صامتة",
      subtitle: "إضاءة طبيعية منحوتة، دراسة للخامات، وتوازن لوني هادئ.",
      summary: "سلسلة تصوير تحريرية تستكشف التباين بين الضوء والظل والأشكال الطبيعية. تم تنفيذها بإعداد إضاءة بسيط يبرز التفاصيل والعمق بما يناسب المجلات الفاخرة والهويات البصرية الراقية.",
      role: "مصور فوتوغرافي ومخرج إبداعي",
      tools: "Lightroom · Photoshop · إضاءة استوديو",
      deliverables: "12 صورة تحريرية عالية الدقة · لوحات عرض"
    }
  },
  {
    id: "luxury-retouch",
    category: "retouching",
    featured: false,
    year: "2025",
    image: "assets/work-retouch.jpg",
    en: {
      categoryLabel: "RETOUCHING",
      title: "Obsidian Chronograph — High-End Product Retouch",
      subtitle: "Precision metal reflections, water composites, and macro polish.",
      summary: "Commercial product retouching study turning studio plates into a razor-sharp campaign hero image. Includes metallic highlight reconstruction, dust removal, micro-contrast sculpting, and atmospheric reflections.",
      role: "Lead Retoucher & Compositor",
      tools: "Adobe Photoshop · Adobe Lightroom",
      deliverables: "Key Campaign Visual · Print & Billboard Masters"
    },
    ar: {
      categoryLabel: "معالجة صور",
      title: "كرونوغراف أوبسيديان — معالجة منتجات فاخرة",
      subtitle: "تحكم دقيق في انعكاسات المعدن ودمج قطرات الماء بتفاصيل ماكرو.",
      summary: "دراسة في معالجة الصور التجارية للمنتجات لتحويل لقطات الاستوديو إلى صورة حملة إعلانية حادة التفاصيل، تشمل إعادة بناء الإضاءة على المعادن والتنظيف الدقيق ونحت التباين.",
      role: "معالج صور رئيسي ودمج بصري",
      tools: "Adobe Photoshop · Adobe Lightroom",
      deliverables: "صورة الحملة الرئيسية · نسخ للطباعة واللوحات الإعلانية"
    }
  },
  {
    id: "ai-storytelling",
    category: "ai",
    featured: false,
    year: "2026",
    image: "assets/work-ai.jpg",
    en: {
      categoryLabel: "AI CONTENT",
      title: "Monolith Horizon — AI Visual Storytelling",
      subtitle: "Architectural fantasy blended seamlessly with cinema lighting.",
      summary: "A hybrid visual concept created with modern AI-powered creative workflows and finished in Adobe Photoshop & Lightroom. Demonstrates how traditional art direction guides generative tools into cohesive, film-ready worlds.",
      role: "AI Content Creator & Art Director",
      tools: "Generative AI Suite · Photoshop · Lightroom",
      deliverables: "Concept Art Series · Animated Storyboard Stills"
    },
    ar: {
      categoryLabel: "محتوى بالذكاء الاصطناعي",
      title: "أفق المونوليث — سرد بصري بالذكاء الاصطناعي",
      subtitle: "عمارة خيالية مدمجة بسلاسة مع إضاءة وتلوين سينمائي.",
      summary: "مشروع بصري هجين تم ابتكاره باستخدام أدوات الذكاء الاصطناعي الحديثة واستكماله في Photoshop وLightroom، يوضح كيف يقود الإخراج الفني التقليدي أدوات التوليد لإنتاج عوالم سينمائية متكاملة.",
      role: "صانع محتوى بالذكاء الاصطناعي ومخرج فني",
      tools: "أدوات الذكاء الاصطناعي التوليدي · Photoshop · Lightroom",
      deliverables: "سلسلة لوحات فنية · كادرات ستوري بورد قابلة للتحريك"
    }
  },
  {
    id: "visual-identity",
    category: "design",
    featured: false,
    year: "2025",
    image: "assets/work-design.jpg",
    en: {
      categoryLabel: "GRAPHIC DESIGN",
      title: "Atelier Noir — Brand & Print Visual System",
      subtitle: "Tactile print collateral, metallic accents, and editorial layout.",
      summary: "A refined graphic design and visual direction showcase pairing deep matte surfaces, restrained gold geometry, and balanced negative space to craft memorable brand touchpoints across digital and print.",
      role: "Senior Graphic Designer",
      tools: "Adobe Illustrator · Photoshop · Lightroom",
      deliverables: "Visual System · Lookbook Layouts · Social Templates"
    },
    ar: {
      categoryLabel: "تصميم جرافيك",
      title: "أتيليه نوار — نظام هوية ومطبوعات فاخرة",
      subtitle: "خامات طباعة ملموسة، لمسات ذهبية دقيقة، وتكوينات تحريرية.",
      summary: "استعراض لتصميم جرافيك وإخراج بصري يجمع بين الأسطح المطفية الداكنة والهندسة الذهبية الهادئة والمساحات الفارغة المتوازنة لصناعة حضور بصري مميز رقمياً ومطبوعاً.",
      role: "مصمم جرافيك أول",
      tools: "Adobe Illustrator · Photoshop · Lightroom",
      deliverables: "نظام بصري · تصميم كتيب عرض · قوالب سوشيال ميديا"
    }
  }
];

/* Bilingual UI Dictionary */
const I18N = {
  en: {
    "nav.work": "Work",
    "nav.reels": "Reels",
    "nav.capabilities": "Capabilities",
    "nav.about": "About",
    "nav.tools": "Tools",
    "nav.contact": "Contact",
    "nav.cta": "Book a Project",
    "hero.eyebrow": "PORTFOLIO · 15+ YEARS OF VISUAL CRAFT",
    "hero.firstName": "George Raafat",
    "hero.lastName": "Towadry",
    "hero.role": "Senior Multimedia & Video Professional",
    "role.photographer": "Photographer",
    "role.videographer": "Videographer",
    "role.editor": "Video Editor",
    "role.designer": "Graphic Designer",
    "role.ai": "AI Content Creator",
    "hero.tagline": "Creative Vision. Professional Execution. Powerful Visual Stories.",
    "hero.ctaPrimary": "Explore Selected Work",
    "hero.ctaYouTube": "YouTube Channel ↗",
    "hero.ctaSecondary": "Let's Collaborate",
    "channel.eyebrow": "ACTUAL VIDEO PORTFOLIO",
    "channel.title": "Watch my real videos on YouTube — @georgeraafatvisuals",
    "channel.desc": "Explore my full collection of filmed, edited, and color-graded projects directly on my channel.",
    "channel.cta": "Watch on YouTube ↗",
    "metric.years": "Years of Experience",
    "metric.disciplines": "Core Creative Disciplines",
    "metric.pipeline": "Hybrid Production Pipeline",
    "metric.endToEnd": "Concept to Final Delivery",
    "hero.scroll": "SCROLL",
    "work.eyebrow": "01 / SELECTED WORK",
    "work.title": "Visual stories built to endure",
    "work.note": "Curated showcase frames spanning cinematography, photography, retouching, design, and AI content. My actual produced videos are live on YouTube (@georgeraafatvisuals).",
    "work.openPill": "View Case Study ↗",
    "filter.all": "All",
    "filter.video": "Video & Film",
    "filter.photography": "Photography",
    "filter.retouching": "Retouching",
    "filter.design": "Graphic Design",
    "filter.ai": "AI Content",
    "reels.eyebrow": "LIVE EMBED · OWN HELIOPOLIS SCHOOLS",
    "reels.title": "Featured video production & reels",
    "reels.note": "Real vertical video coverage filmed, edited, and produced for Own Heliopolis Schools. Select any video below to play it live.",
    "reels.playlistCta": "Full Playlist (26 Videos) ↗",
    "reels.nowPlaying": "NOW PLAYING",
    "reels.openYt": "YouTube ↗",
    "reels.queueTitle": "PLAYLIST · OWN HELIOPOLIS SCHOOLS",
    "reels.tag": "Own Heliopolis Schools · Reel",
    "cap.eyebrow": "02 / CAPABILITIES",
    "cap.title": "Full-spectrum multimedia execution",
    "cap.note": "Blending 15+ years of traditional production discipline with modern creative direction and AI-accelerated workflows.",
    "cap1.title": "Videography & Cinematography",
    "cap1.desc": "Commercial films, brand stories, interviews, and social-first video shoots crafted with intentional lighting, movement, and narrative pacing.",
    "cap1.t1": "Direction",
    "cap1.t2": "4K Capture",
    "cap1.t3": "Lighting",
    "cap2.title": "Cinematic Video Editing & Post-Production",
    "cap2.desc": "Rhythm-driven editing, seamless transitions, motion graphics, sound shaping, and filmic color grading that elevate raw footage into compelling stories.",
    "cap2.t3": "Color Grade",
    "cap3.title": "Photography & High-End Retouching",
    "cap3.desc": "Editorial portraits, product photography, and commercial campaigns paired with meticulous retouching, tone sculpting, and realistic compositing.",
    "cap3.t3": "Retouching",
    "cap4.title": "Graphic Design & Visual Identity",
    "cap4.desc": "Cohesive brand assets, campaign key visuals, thumbnails, and social media design systems engineered to stand out across digital platforms.",
    "cap4.t2": "Campaigns",
    "cap4.t3": "Branding",
    "cap5.title": "AI Content Creation & Hybrid Direction",
    "cap5.desc": "Concept visualization, AI-generated visuals and motion assets seamlessly integrated with real-world photography and post-production mastery.",
    "cap5.t1": "AI Visuals",
    "cap5.t2": "Hybrid VFX",
    "cap5.t3": "Concept Art",
    "about.eyebrow": "03 / ABOUT",
    "about.title": "Craft shaped by 15+ years behind the lens & timeline",
    "about.captionLeft": "EDITING & COLOR SUITE",
    "about.p1": "A creative and results-driven Senior Multimedia Professional with over 15 years of experience in photography, videography, cinematic video editing, photo retouching, and graphic design.",
    "about.p2": "Specialized in transforming creative concepts into compelling visual stories through professional filming, advanced editing techniques, and modern AI-powered creative tools.",
    "about.p3": "Highly skilled in Adobe Photoshop, Lightroom, Premiere Pro, After Effects, and Illustrator, with a strong background in visual storytelling, creative direction, digital content production, and social media campaigns.",
    "about.p4": "Passionate about combining traditional media production expertise with emerging AI technologies to create innovative, high-quality visual experiences.",
    "pillar.1": "Visual Storytelling",
    "pillar.2": "Creative Direction",
    "pillar.3": "Social Campaigns",
    "tools.eyebrow": "04 / TOOLKIT & PROCESS",
    "tools.title": "Precision tools. Proven workflow.",
    "tool.ps": "Compositing, retouching & key visuals",
    "tool.lr": "Color development & photographic grading",
    "tool.pr": "Cinematic cuts, pacing & story assembly",
    "tool.ae": "Motion graphics, titles & visual polish",
    "tool.ai": "Vector identities, icons & brand systems",
    "tool.genaiTitle": "AI Creative Tools",
    "tool.genai": "Generative imagery, video & concept acceleration",
    "proc1.title": "Concept & Direction",
    "proc1.desc": "Defining narrative, visual references, mood, and deliverables tailored to your audience.",
    "proc2.title": "Shoot & Generate",
    "proc2.desc": "Capturing crisp photography & footage or generating bespoke AI visual concepts.",
    "proc3.title": "Edit, Retouch & Grade",
    "proc3.desc": "Shaping story, motion, color, and graphic polish across Adobe Creative Cloud.",
    "proc4.title": "Deliver & Amplify",
    "proc4.desc": "Platform-ready masters optimized for broadcast, web, print, and social campaigns.",
    "contact.eyebrow": "05 / GET IN TOUCH",
    "contact.title": "Let's build something unforgettable.",
    "contact.desc": "Available for commercial projects, creative direction, cinematic editing, brand campaigns, and AI-powered visual production.",
    "contact.emailLabel": "DIRECT EMAIL",
    "contact.phoneLabel": "PHONE & WHATSAPP",
    "contact.whatsapp": "WhatsApp ↗",
    "contact.copy": "Copy",
    "form.name": "Your Name",
    "form.namePh": "e.g. Alex Carter",
    "form.email": "Email Address",
    "form.emailPh": "you@company.com",
    "form.service": "Project Focus",
    "form.opt1": "Video Production & Editing",
    "form.opt2": "Photography & Retouching",
    "form.opt3": "Graphic Design & Branding",
    "form.opt4": "AI Content Creation",
    "form.opt5": "Full Multimedia Campaign",
    "form.brief": "Project Brief",
    "form.briefPh": "Tell me about your vision, timeline, and goals...",
    "form.submit": "Prepare Project Inquiry",
    "footer.copy": "© 2026 George Raafat Towadry. All rights reserved.",
    "footer.top": "BACK TO TOP ↑",
    "modal.sample": "SHOWCASE SLOT",
    "modal.roleLabel": "ROLE",
    "modal.toolsLabel": "TOOLS",
    "modal.deliverablesLabel": "DELIVERABLES",
    "modal.prev": "← Previous",
    "modal.next": "Next →",
    "toast.copied": "Email copied to clipboard",
    "toast.phoneCopied": "Phone number copied to clipboard",
    "toast.social": "Add your real profile URL in index.html to activate this link"
  },
  ar: {
    "nav.work": "الأعمال",
    "nav.reels": "الريلز",
    "nav.capabilities": "الخدمات",
    "nav.about": "عني",
    "nav.tools": "الأدوات",
    "nav.contact": "تواصل معي",
    "nav.cta": "احجز مشروعك",
    "hero.eyebrow": "بورتفوليو · خبرة تتجاوز 15 عاماً",
    "hero.firstName": "جورج رأفت",
    "hero.lastName": "توادرى",
    "hero.role": "خبير أول في الوسائط المتعددة والفيديو",
    "role.photographer": "مصور فوتوغرافي",
    "role.videographer": "مصور فيديو",
    "role.editor": "مونتير سينمائي",
    "role.designer": "مصمم جرافيك",
    "role.ai": "صانع محتوى بالذكاء الاصطناعي",
    "hero.tagline": "رؤية إبداعية. تنفيذ احترافي. قصص بصرية مؤثرة.",
    "hero.ctaPrimary": "تصفح الأعمال المختارة",
    "hero.ctaYouTube": "قناة يوتيوب ↗",
    "hero.ctaSecondary": "لنتعاون معاً",
    "channel.eyebrow": "أعمالي الفعلية بالفيديو",
    "channel.title": "شاهد فيديوهاتي الحقيقية على يوتيوب — @georgeraafatvisuals",
    "channel.desc": "تصفح جميع مشاريع التصوير والمونتاج والتلوين التي نفذتها فعلياً مباشرة على القناة.",
    "channel.cta": "شاهد على يوتيوب ↗",
    "metric.years": "سنة خبرة عملية",
    "metric.disciplines": "تخصصات إبداعية رئيسية",
    "metric.pipeline": "منظومة إنتاج هجينة",
    "metric.endToEnd": "من الفكرة حتى التسليم النهائي",
    "hero.scroll": "اكتشف المزيد",
    "work.eyebrow": "01 / الأعمال المختارة",
    "work.title": "قصص بصرية صُنعت لتدوم",
    "work.note": "نماذج استعراضية للتصوير والريتاتش والتصميم والذكاء الاصطناعي. أما الفيديوهات الفعلية التي أنتجتها وقمت بمونتاجها فموجودة كاملة على قناتي في يوتيوب (@georgeraafatvisuals).",
    "work.openPill": "عرض تفاصيل العمل ↗",
    "filter.all": "الكل",
    "filter.video": "فيديو وسينما",
    "filter.photography": "تصوير فوتوغرافي",
    "filter.retouching": "معالجة صور",
    "filter.design": "تصميم جرافيك",
    "filter.ai": "الذكاء الاصطناعي",
    "reels.eyebrow": "عرض مباشر · مدرسة أون هليوبوليس",
    "reels.title": "أبرز فيديوهات الإنتاج والريلز",
    "reels.note": "تغطية فيديو حقيقية قمت بتصويرها ومونتاجها لمدرسة أون هليوبوليس للغات. اضغط على أي فيديو لتشغيله مباشرة داخل الصفحة.",
    "reels.playlistCta": "القائمة الكاملة (26 فيديو) ↗",
    "reels.nowPlaying": "يعرض الآن",
    "reels.openYt": "يوتيوب ↗",
    "reels.queueTitle": "قائمة التشغيل · مدرسة أون هليوبوليس",
    "reels.tag": "مدرسة أون هليوبوليس · ريلز",
    "cap.eyebrow": "02 / الخدمات والقدرات",
    "cap.title": "تنفيذ متكامل لكل عناصر الإنتاج البصري",
    "cap.note": "دمج أكثر من 15 عاماً من الخبرة التقليدية في الإنتاج مع الإخراج الإبداعي الحديث وأدوات الذكاء الاصطناعي.",
    "cap1.title": "التصوير السينمائي والفيديو",
    "cap1.desc": "أفلام تجارية، قصص علامات تجارية، مقابلات وفيديوهات مخصصة للسوشيال ميديا بإضاءة وحركة وإيقاع سردي مدروس.",
    "cap1.t1": "إخراج",
    "cap1.t2": "تصوير 4K",
    "cap1.t3": "إضاءة",
    "cap2.title": "المونتاج السينمائي وما بعد الإنتاج",
    "cap2.desc": "مونتاج يعتمد على الإيقاع، انتقالات سلسة، موشن جرافيك، هندسة صوتية وتدريج ألوان سينمائي يحوّل اللقطات إلى قصص مؤثرة.",
    "cap2.t3": "تدريج ألوان",
    "cap3.title": "التصوير الفوتوغرافي والمعالجة المتقدمة",
    "cap3.desc": "صور تحريرية وبورتريه وتصوير منتجات وحملات إعلانية مع ريتاتش دقيق ونحت لوني ودمج بصري واقعي.",
    "cap3.t3": "ريتاتش",
    "cap4.title": "تصميم الجرافيك والهوية البصرية",
    "cap4.desc": "تصميم هويات متكاملة، بوسترات حملات، صور مصغرة وقوالب سوشيال ميديا تمنح علامتك حضوراً مميزاً عبر كل المنصات.",
    "cap4.t2": "حملات",
    "cap4.t3": "هوية بصرية",
    "cap5.title": "صناعة المحتوى بالذكاء الاصطناعي",
    "cap5.desc": "تصور المفاهيم الإبداعية وتوليد صور وفيديوهات بالذكاء الاصطناعي مدمجة بسلاسة مع التصوير الواقعي والخبرة الاحترافية في المونتاج.",
    "cap5.t1": "صور AI",
    "cap5.t2": "دمج هجين",
    "cap5.t3": "تصورات فنية",
    "about.eyebrow": "03 / نبذة عني",
    "about.title": "حرفية صقلتها أكثر من 15 عاماً خلف العدسة والتايم لاين",
    "about.captionLeft": "غرفة المونتاج والتلوين",
    "about.p1": "خبير أول في الوسائط المتعددة مبدع ويركّز على النتائج، بخبرة تتجاوز 15 عاماً في التصوير الفوتوغرافي، تصوير الفيديو، المونتاج السينمائي، معالجة الصور وتصميم الجرافيك.",
    "about.p2": "متخصص في تحويل الأفكار الإبداعية إلى قصص بصرية مقنعة عبر التصوير الاحترافي، وتقنيات المونتاج المتقدمة، وأدوات الذكاء الاصطناعي الإبداعية الحديثة.",
    "about.p3": "إتقان عالٍ لبرامج Adobe Photoshop وLightroom وPremiere Pro وAfter Effects وIllustrator، مع خلفية قوية في السرد البصري والإخراج الإبداعي وإنتاج المحتوى الرقمي وحملات السوشيال ميديا.",
    "about.p4": "شغوف بدمج خبرات الإنتاج الإعلامي التقليدي مع تقنيات الذكاء الاصطناعي الناشئة لابتكار تجارب بصرية حديثة وعالية الجودة.",
    "pillar.1": "السرد البصري",
    "pillar.2": "الإخراج الإبداعي",
    "pillar.3": "حملات السوشيال",
    "tools.eyebrow": "04 / الأدوات ومنهجية العمل",
    "tools.title": "أدوات دقيقة. خطوات واضحة.",
    "tool.ps": "الدمج البصري، الريتاتش وتصميم الكادرات الرئيسية",
    "tool.lr": "التطوير اللوني وتدريج الصور الفوتوغرافية",
    "tool.pr": "المونتاج السينمائي وضبط الإيقاع وبناء القصة",
    "tool.ae": "الموشن جرافيك، العناوين واللمسات البصرية",
    "tool.ai": "تصميم الهويات الفيكتور والأيقونات وأنظمة البراند",
    "tool.genaiTitle": "أدوات الذكاء الاصطناعي",
    "tool.genai": "توليد الصور والفيديو وتسريع بناء الأفكار البصرية",
    "proc1.title": "الفكرة والتوجه",
    "proc1.desc": "تحديد القصة والمراجع البصرية والأسلوب والمخرجات المناسبة لجمهورك.",
    "proc2.title": "التصوير والتوليد",
    "proc2.desc": "تنفيذ تصوير احترافي أو توليد مشاهد بصرية مبتكرة بالذكاء الاصطناعي.",
    "proc3.title": "المونتاج والمعالجة",
    "proc3.desc": "تشكيل الإيقاع واللون والموشن واللمسات الفنية عبر حزمة Adobe.",
    "proc4.title": "التسليم والانتشار",
    "proc4.desc": "تصدير نسخ جاهزة للعرض على الويب والمنصات الرقمية والطباعة بأعلى جودة.",
    "contact.eyebrow": "05 / تواصل معي",
    "contact.title": "لنصنع عملاً لا يُنسى معاً.",
    "contact.desc": "متاح للمشاريع التجارية، الإخراج الإبداعي، المونتاج السينمائي، الحملات الرقمية، وصناعة المحتوى البصري بالذكاء الاصطناعي.",
    "contact.emailLabel": "البريد الإلكتروني المباشر",
    "contact.phoneLabel": "الهاتف وواتساب",
    "contact.whatsapp": "واتساب ↗",
    "contact.copy": "نسخ",
    "form.name": "الاسم",
    "form.namePh": "مثال: أحمد علي",
    "form.email": "البريد الإلكتروني",
    "form.emailPh": "you@company.com",
    "form.service": "نوع المشروع",
    "form.opt1": "تصوير ومونتاج فيديو",
    "form.opt2": "تصوير فوتوغرافي وريتاتش",
    "form.opt3": "تصميم جرافيك وهوية بصرية",
    "form.opt4": "صناعة محتوى بالذكاء الاصطناعي",
    "form.opt5": "حملة وسائط متعددة متكاملة",
    "form.brief": "تفاصيل المشروع",
    "form.briefPh": "احكيلي عن رؤيتك والمدة الزمنية وأهداف المشروع...",
    "form.submit": "تجهيز طلب التواصل",
    "footer.copy": "© 2026 جورج رأفت توادرى. جميع الحقوق محفوظة.",
    "footer.top": "العودة للأعلى ↑",
    "modal.sample": "نموذج عرض",
    "modal.roleLabel": "الدور",
    "modal.toolsLabel": "الأدوات",
    "modal.deliverablesLabel": "المخرجات",
    "modal.prev": "السابق →",
    "modal.next": "← التالي",
    "toast.copied": "تم نسخ البريد الإلكتروني",
    "toast.phoneCopied": "تم نسخ رقم الهاتف",
    "toast.social": "يمكنك إضافة رابط حسابك الحقيقي داخل index.html"
  }
};

/* State */
let currentLang = "en";
let currentFilter = "all";
let visibleProjects = [...PORTFOLIO_PROJECTS];
let activeModalIndex = 0;

/* DOM */
const siteHeader = document.getElementById("siteHeader");
const heroBg = document.getElementById("heroBg");
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const workGrid = document.getElementById("workGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyPhoneBtn = document.getElementById("copyPhoneBtn");
const reelIframe = document.getElementById("reelIframe");
const reelList = document.getElementById("reelList");
const reelActiveTitle = document.getElementById("reelActiveTitle");
const reelExternalLink = document.getElementById("reelExternalLink");
const reelCount = document.getElementById("reelCount");
let activeReelIndex = 0;
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

/* Render Projects */
function renderProjects() {
  visibleProjects = currentFilter === "all"
    ? [...PORTFOLIO_PROJECTS]
    : PORTFOLIO_PROJECTS.filter((p) => p.category === currentFilter);

  workGrid.innerHTML = visibleProjects
    .map((project, idx) => {
      const content = project[currentLang];
      const isFeatured = currentFilter === "all" && project.featured;
      const indexStr = String(idx + 1).padStart(2, "0");
      return `
        <button type="button" class="work-card ${isFeatured ? "featured" : ""}" data-index="${idx}" aria-label="${content.title}">
          <div class="work-media">
            <img src="${project.image}" alt="${content.title}" loading="${idx < 2 ? "eager" : "lazy"}" />
            <div class="work-overlay">
              <span class="work-open-pill mono">${I18N[currentLang]["work.openPill"]}</span>
            </div>
          </div>
          <div class="work-info">
            <div>
              <div class="work-meta mono">
                <span>${content.categoryLabel}</span>
                <span>·</span>
                <span>${project.year}</span>
              </div>
              <h3 class="work-title">${content.title}</h3>
              <p class="work-subtitle">${content.subtitle}</p>
            </div>
            <span class="work-index mono">${indexStr}</span>
          </div>
        </button>
      `;
    })
    .join("");

  workGrid.querySelectorAll(".work-card").forEach((card) => {
    card.addEventListener("click", () => {
      openModal(Number(card.dataset.index));
    });
  });
}

/* Language Switcher */
function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (I18N[lang][key]) {
      el.setAttribute("placeholder", I18N[lang][key]);
    }
  });

  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-lang-label") === lang);
  });

  document.title = lang === "ar"
    ? "جورج رأفت توادرى — خبير أول في الوسائط المتعددة والفيديو"
    : "George Raafat Towadry — Senior Multimedia & Video Professional";

  renderProjects();
  renderReels();
  if (projectModal.classList.contains("open")) {
    populateModal(activeModalIndex);
  }
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});

/* Filter Tabs */
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

/* Modal */
function populateModal(index) {
  const project = visibleProjects[index];
  if (!project) return;
  const content = project[currentLang];

  document.getElementById("modalImage").src = project.image;
  document.getElementById("modalImage").alt = content.title;
  document.getElementById("modalCategory").textContent = content.categoryLabel;
  document.getElementById("modalYear").textContent = project.year;
  document.getElementById("modalTitle").textContent = content.title;
  document.getElementById("modalSummary").textContent = content.summary;
  document.getElementById("modalRole").textContent = content.role;
  document.getElementById("modalTools").textContent = content.tools;
  document.getElementById("modalDeliverables").textContent = content.deliverables;
  document.getElementById("modalCounter").textContent = `${index + 1} / ${visibleProjects.length}`;
}

function openModal(index) {
  activeModalIndex = index;
  populateModal(index);
  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepModal(delta) {
  if (!visibleProjects.length) return;
  activeModalIndex = (activeModalIndex + delta + visibleProjects.length) % visibleProjects.length;
  populateModal(activeModalIndex);
}

modalClose.addEventListener("click", closeModal);
modalPrev.addEventListener("click", () => stepModal(-1));
modalNext.addEventListener("click", () => stepModal(1));
projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!projectModal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") stepModal(currentLang === "ar" ? -1 : 1);
  if (e.key === "ArrowLeft") stepModal(currentLang === "ar" ? 1 : -1);
});

/* Header Scroll & Hero Parallax */
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    siteHeader.classList.toggle("scrolled", y > 40);
    if (heroBg && y < window.innerHeight * 1.2) {
      heroBg.style.transform = `scale(1.05) translateY(${y * 0.14}px)`;
    }
    ticking = false;
  });
}, { passive: true });

/* Mobile Drawer */
function toggleDrawer(force) {
  const open = typeof force === "boolean" ? force : !mobileDrawer.classList.contains("open");
  mobileDrawer.classList.toggle("open", open);
  mobileDrawer.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

menuToggle.addEventListener("click", () => toggleDrawer());
mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => toggleDrawer(false));
});

/* Copy Email & Phone */
copyEmailBtn.addEventListener("click", async () => {
  const email = document.getElementById("directEmail").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    showToast(I18N[currentLang]["toast.copied"]);
  } catch {
    showToast(email);
  }
});

if (copyPhoneBtn) {
  copyPhoneBtn.addEventListener("click", async () => {
    const phone = document.getElementById("directPhone").textContent.trim();
    try {
      await navigator.clipboard.writeText(phone);
      showToast(I18N[currentLang]["toast.phoneCopied"]);
    } catch {
      showToast(phone);
    }
  });
}

/* Placeholder social links feedback */
document.querySelectorAll('[data-placeholder-link="true"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(I18N[currentLang]["toast.social"]);
  });
});

/* Inquiry Form */
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const service = document.getElementById("projectType").value;
  const brief = document.getElementById("projectBrief").value.trim();

  if (!name || !email || !brief) {
    formFeedback.textContent = currentLang === "ar"
      ? "من فضلك املأ الاسم والبريد وتفاصيل المشروع."
      : "Please fill in your name, email, and project brief.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry — ${service} (${name})`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nProject Focus: ${service}\n\nBrief:\n${brief}`
  );
  const mailtoUrl = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;

  formFeedback.innerHTML = currentLang === "ar"
    ? `تم تجهيز رسالتك بنجاح! <a href="${mailtoUrl}">اضغط هنا لفتحها في برنامج البريد</a>.`
    : `Your inquiry is ready! <a href="${mailtoUrl}">Open it in your email app</a> to send directly.`;

  showToast(currentLang === "ar" ? "تم تجهيز طلب التواصل" : "Inquiry ready to send");
});

/* Scroll Reveal */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* Live YouTube Reels Playlist Player */
function selectReel(index, autoplay = true) {
  const reel = SCHOOL_REELS[index];
  if (!reel || !reelIframe) return;
  activeReelIndex = index;

  const autoParam = autoplay ? "&autoplay=1" : "";
  reelIframe.src = `https://www.youtube-nocookie.com/embed/${reel.id}?rel=0&modestbranding=1${autoParam}`;
  reelIframe.title = `${reel.title} — Own Heliopolis Schools`;
  if (reelActiveTitle) reelActiveTitle.textContent = reel.title;
  if (reelExternalLink) {
    reelExternalLink.href = `https://www.youtube.com/watch?v=${reel.id}&list=${PLAYLIST_ID}`;
  }

  document.querySelectorAll(".reel-item").forEach((el, idx) => {
    const isActive = idx === index;
    el.classList.toggle("active", isActive);
    el.setAttribute("aria-pressed", String(isActive));
  });
}

function renderReels() {
  if (!reelList) return;
  if (reelCount) reelCount.textContent = String(SCHOOL_REELS.length).padStart(2, "0");

  reelList.innerHTML = SCHOOL_REELS.map((reel, idx) => {
    const isActive = idx === activeReelIndex;
    return `
      <button type="button" class="reel-item ${isActive ? "active" : ""}" data-reel-index="${idx}" aria-pressed="${isActive}">
        <span class="reel-item-num mono">${String(idx + 1).padStart(2, "0")}</span>
        <div class="reel-thumb">
          <img src="https://i.ytimg.com/vi/${reel.id}/hqdefault.jpg" alt="${reel.title}" loading="lazy" />
          <span class="reel-play-badge" aria-hidden="true">▶</span>
        </div>
        <div class="reel-item-info">
          <span class="reel-item-title">${reel.title}</span>
          <span class="reel-item-sub">${I18N[currentLang]["reels.tag"]}</span>
        </div>
        <span class="reel-item-duration mono">${reel.duration}</span>
      </button>
    `;
  }).join("");

  reelList.querySelectorAll(".reel-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectReel(Number(btn.dataset.reelIndex), true);
    });
  });
}

/* Init */
renderProjects();
renderReels();
