import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Send,
  Video,
  X,
} from "lucide-react";
import { ScrollGlobe, type ScrollGlobeSection, type ScrollGlobePosition } from "@/components/ui/landing-page";
import { VisitingCard } from "@/components/VisitingCard";
import { ButtonIcon3D } from "@/components/ButtonIcon3D";
import {
  COMPANY_INFO,
  CORE_SERVICES,
  INSIGHTS_ARTICLES,
  PROJECTS_DATA,
} from "@/data/servicesData";
import {
  DIRECTOR_FEATURED_WORK,
  DIRECTOR_PROFILE,
  DIRECTOR_SKILLS,
  DIRECTOR_STATS,
} from "@/data/directorData";
import {
  EVENT_CATEGORIES,
  getAllEvents,
  getEventYears,
  isVideoUrl,
  resolveImageUrl,
} from "@/data/events";
import { EventItem, ServiceItem } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  getLocalizedServices,
  getLocalizedProjects,
  getLocalizedInsights,
  getLocalizedMainObjects,
  getLocalizedFurtheranceObjects,
  getLocalizedNationalMissions,
  getLocalizedCoreObjectsSummary,
  getLocalizedDirectorProfile,
  getLocalizedDirectorStats,
  getLocalizedDirectorSkills,
  getLocalizedFeaturedWork,
  getLocalizedEventCategory,
  getLocalizedEvent,
} from "@/i18n/contentTranslations";
import { cn } from "@/lib/utils";
import { LinkedInUpdatesSection } from "@/components/LinkedInUpdatesSection";
import { CountUpStat } from "@/components/CountUpStat";
import { Reveal } from "@/components/Reveal";
import type { ContactSubjectOption } from "@/App";

import visionBannerImg from "@/assets/images/about_vision_banner_1797139420771.jpg";
import missionBannerImg from "@/assets/images/about_mission_banner_1797139421546.jpg";
import objectivesBannerImg from "@/assets/images/about_objectives_banner_1797139422482.jpg";
import directorPhotoImg from "@/assets/My Photo/my.jpeg";
import uttarakhandGeoportalImg from "@/assets/Projects/Uttarakhand-Geoportal.png";
import almoraPilotTerrainImg from "@/assets/images/almora_pilot_terrain_1798548743037.jpg";

import service1Banner from "@/assets/images/service_1_banner_1789822361499.webp";
import service2Banner from "@/assets/images/service_2_banner_1789920757626.webp";
import service3Banner from "@/assets/images/service_3_banner_1789921059747.webp";
import service4Banner from "@/assets/images/service_4_banner_1789921283127.webp";
import service5Banner from "@/assets/images/service_5_banner_1789921414372.webp";
import service6Banner from "@/assets/images/service_6_clean_1798175215339.jpg";
import service7Banner from "@/assets/images/service_7_clean_1798175217129.jpg";
import service8Banner from "@/assets/images/service_8_clean_1798175220077.jpg";
import service9Banner from "@/assets/images/service_9_banner_1790053167291.webp";
import service10Banner from "@/assets/images/service_10_clean_1798175217994.jpg";
import service11Banner from "@/assets/images/service_11_clean_1798175219758.jpg";
import service12Banner from "@/assets/images/service_12_banner_1790054191491.webp";

const SERVICE_BANNERS: Record<string, string> = {
  "01": service1Banner,
  "02": service2Banner,
  "03": service3Banner,
  "04": service4Banner,
  "05": service5Banner,
  "06": service6Banner,
  "07": service7Banner,
  "08": service8Banner,
  "09": service9Banner,
  "10": service10Banner,
  "11": service11Banner,
  "12": service12Banner,
};

const PRIMARY_MAILBOX = "geoversedmailbox@gmail.com";
const CC_MAILBOX = "varunrawatmailbox2507@gmail.com";
const WHATSAPP_NUMBER = "918273753398";

const MAIN_OBJECTS = [
  {
    id: 1,
    title: "SaaS Platforms & Enterprise Software",
    text: "Designing, developing, implementing, maintaining, and operating software, SaaS platforms, cloud-based applications, and enterprise solutions.",
  },
  {
    id: 2,
    title: "Artificial Intelligence & Decision Support",
    text: "Development and application of AI, Machine Learning, data analytics, automation systems, and decision-support systems.",
  },
  {
    id: 3,
    title: "GIS, Remote Sensing, Drone & LiDAR",
    text: "Geographic Information Systems, Remote Sensing, Drone Survey, LiDAR Survey, mapping, surveying, and allied geospatial services.",
  },
  {
    id: 4,
    title: "Satellite Image Processing & 3D Terrain",
    text: "GIS mapping, satellite image processing, spatial data analysis, 3D terrain modeling, watershed mapping, and data management.",
  },
  {
    id: 5,
    title: "Web GIS, Mobile GIS & Visualization",
    text: "Designing, developing, and implementing Web GIS, Mobile GIS applications, digital mapping platforms, and visualization systems.",
  },
  {
    id: 6,
    title: "IT Consulting & Cybersecurity",
    text: "IT consulting, system integration, DevOps services, cybersecurity services, and enterprise digital transformation.",
  },
  {
    id: 7,
    title: "Consultancy & Detailed Project Reports",
    text: "Preparation of DPRs, project planning, execution, and monitoring in water resources, river rejuvenation, forestry, agriculture, and infrastructure.",
  },
  {
    id: 8,
    title: "National Flagship Programmes",
    text: "Technical consultants or implementing agencies for PM Gati-Shakti, SARRA, Jal Jeevan Mission, MGNREGA, CAMPA, Namami Gange, Smart Cities, and Disaster Management.",
  },
  {
    id: 9,
    title: "Software Products, Platforms & APIs",
    text: "Developing, owning, licensing, selling, leasing, or dealing in software products, applications, platforms, and APIs.",
  },
];

const FURTHERANCE_OBJECTS = [
  {
    id: 1,
    title: "Collaborations & Joint Ventures",
    text: "Partnerships with government authorities, companies, firms, institutions, or individuals to execute geospatial and AI initiatives.",
  },
  {
    id: 2,
    title: "Funding & Financial Assistance",
    text: "Raising capital, grants, loans, or investments from banks, financial institutions, and lawful sources.",
  },
  {
    id: 3,
    title: "R&D Centers & Technical Institutions",
    text: "Establishing and operating research, development, and training centers related to geospatial and AI technologies.",
  },
  {
    id: 4,
    title: "Intellectual Property Commercialization",
    text: "Acquiring, registering, protecting, and commercializing patents, copyrights, trademarks, software, and proprietary technologies.",
  },
  {
    id: 5,
    title: "Talent & Capacity Building",
    text: "Recruiting, training, and retaining professionals, consultants, and technical personnel.",
  },
  {
    id: 6,
    title: "Incidental Lawful Acts",
    text: "All other lawful acts and initiatives conducive to attaining the statutory objects of the Company.",
  },
];

const NATIONAL_MISSIONS = [
  {
    name: "PM Gati-Shakti",
    domain: "National Master Plan",
    desc: "Multi-modal connectivity mapping, corridor planning, and geospatial synchronization across ministries.",
  },
  {
    name: "Jal Jeevan Mission",
    domain: "Water Security",
    desc: "GIS-driven rural water supply tracking, spring-shed rejuvenation, and village water safety plans.",
  },
  {
    name: "Namami Gange",
    domain: "River Basin Management",
    desc: "Upper Ganga catchment mapping, floodplain zoning, and high-altitude river health monitoring.",
  },
  {
    name: "SARRA",
    domain: "Rural Resource Analytics",
    desc: "Spatial analytics for precision rural infrastructure, surveys, and demographic planning.",
  },
  {
    name: "CAMPA",
    domain: "Forestry & Afforestation",
    desc: "Forest canopy density mapping, afforestation monitoring, and carbon sequestration modeling.",
  },
  {
    name: "MGNREGA",
    domain: "Watershed Planning",
    desc: "GIS-based natural resource management spatial audits and community asset geolocation.",
  },
  {
    name: "Smart Cities Mission",
    domain: "Urban Spatial Platforms",
    desc: "Digital twins, 3D municipal GIS modeling, utility mapping, and command center layers.",
  },
  {
    name: "Disaster Management",
    domain: "Himalayan Risk Reduction",
    desc: "Landslide hazard zonation, flash flood susceptibility modeling, and early warning GIS layers.",
  },
];

const CORE_OBJECTS_SUMMARY = [
  {
    number: "01",
    title: "Enterprise AI & SaaS Innovation",
    clause: "Clause 3(a)(1, 2, 3, 9)",
    desc: "SaaS platforms, ML satellite feature extraction, predictive decision-support dashboards, and custom geospatial APIs.",
  },
  {
    number: "02",
    title: "Geospatial, Drone & LiDAR Surveys",
    clause: "Clause 3(a)(4, 5)",
    desc: "Multispectral remote sensing, UAV photogrammetry, RTK-GPS geodetic surveys, LiDAR processing, and 3D terrain modeling.",
  },
  {
    number: "03",
    title: "Web-GIS, Cloud & Digital Platforms",
    clause: "Clause 3(a)(6, 7)",
    desc: "Responsive Web-GIS and Mobile GIS apps, PostGIS & GeoServer architecture, DevOps pipelines, and IT consulting.",
  },
  {
    number: "04",
    title: "DPRs & Natural Resource Engineering",
    clause: "Clause 3(a)(8)",
    desc: "Detailed Project Reports in water resources, river rejuvenation, agriculture, environmental assessments, and hill infrastructure.",
  },
];

const GLOBE_POSITIONS: ScrollGlobePosition[] = [
  { top: "48%", left: "78%", scale: 1.15, opacity: 1 }, // 0: Home / Hero
  { top: "50%", left: "50%", scale: 1.05, opacity: 0.85 }, // 1: See It Live
  { top: "24%", left: "50%", scale: 0.92, opacity: 0.88 }, // 2: About
  { top: "24%", left: "86%", scale: 1.18, opacity: 0.85 }, // 3: Services
  { top: "50%", left: "14%", scale: 1.02, opacity: 0.85 }, // 4: Events
  { top: "50%", left: "50%", scale: 1.15, opacity: 0.78 }, // 5: Projects
  { top: "26%", left: "84%", scale: 1.02, opacity: 0.85 }, // 6: Insights
  { top: "50%", left: "16%", scale: 1.05, opacity: 0.85 }, // 7: Director
  { top: "50%", left: "84%", scale: 1.1, opacity: 0.85 }, // 8: Corporate Charter
  { top: "50%", left: "50%", scale: 1.2, opacity: 0.82 }, // 9: Contact
];

const CONTACT_SUBJECT_OPTIONS: ContactSubjectOption[] = [
  "Web GIS Portal",
  "GIS Training",
  "Remote Sensing / LULC",
  "AI Solution",
  "Other",
];

export interface ScrollWebsiteLayoutProps {
  header: React.ReactNode;
  footer: React.ReactNode;
  onOpenQuote: (service?: ServiceItem, explicitSubject?: ContactSubjectOption) => void;
  onOpenServiceDetails: (service: ServiceItem) => void;
  onSelectEvent: (event: EventItem) => void;
  onReturnToSatellite: () => void;
  selectedSubject: ContactSubjectOption;
  onSubjectChange: (subject: ContactSubjectOption) => void;
}

export const ScrollWebsiteLayout: React.FC<ScrollWebsiteLayoutProps> = ({
  header,
  footer,
  onOpenQuote,
  onOpenServiceDetails,
  onSelectEvent,
  selectedSubject,
  onSubjectChange,
  onReturnToSatellite,
}) => {
  const { t, language, locale } = useLanguage();

  // Localized data collections
  const localizedServices = useMemo(() => getLocalizedServices(CORE_SERVICES, language), [language]);
  const localizedProjects = useMemo(() => getLocalizedProjects(PROJECTS_DATA, language), [language]);
  const localizedInsights = useMemo(() => getLocalizedInsights(INSIGHTS_ARTICLES, language), [language]);
  const localizedMainObjects = useMemo(() => getLocalizedMainObjects(MAIN_OBJECTS, language), [language]);
  const localizedFurtheranceObjects = useMemo(
    () => getLocalizedFurtheranceObjects(FURTHERANCE_OBJECTS, language),
    [language]
  );
  const localizedNationalMissions = useMemo(
    () => getLocalizedNationalMissions(NATIONAL_MISSIONS, language),
    [language]
  );
  const localizedCoreObjectsSummary = useMemo(
    () => getLocalizedCoreObjectsSummary(CORE_OBJECTS_SUMMARY, language),
    [language]
  );
  const localizedDirectorProfile = useMemo(
    () => getLocalizedDirectorProfile(DIRECTOR_PROFILE, language),
    [language]
  );
  const localizedDirectorStats = useMemo(
    () => getLocalizedDirectorStats(DIRECTOR_STATS, language),
    [language]
  );
  const localizedDirectorSkills = useMemo(
    () => getLocalizedDirectorSkills(DIRECTOR_SKILLS, language),
    [language]
  );
  const localizedFeaturedWork = useMemo(
    () => getLocalizedFeaturedWork(DIRECTOR_FEATURED_WORK, language),
    [language]
  );

  // Interactive section state
  const [objectsFilter, setObjectsFilter] = useState<"all" | "main" | "furtherance">("all");
  const [serviceView, setServiceView] = useState<"all" | "geospatial" | "planning" | "research">("all");
  const [projectFilter, setProjectFilter] = useState("All");
  const [charterTab, setCharterTab] = useState<"profile" | "objects" | "missions" | "governance">("profile");
  const [directorImgFailed, setDirectorImgFailed] = useState(false);
  const [showAlmoraPilotModal, setShowAlmoraPilotModal] = useState(false);
  const [almoraPilotGroup, setAlmoraPilotGroup] = useState<string | null>(null);
  const [almoraPilotBm, setAlmoraPilotBm] = useState<"sat" | "osm" | "topo">("sat");
  const [almoraPilotQuery, setAlmoraPilotQuery] = useState("");
  const [almoraMiniSearch, setAlmoraMiniSearch] = useState("");
  const [almoraSummary, setAlmoraSummary] = useState<{
    source?: string;
    groups: Record<string, number>;
    searchCount: number;
  }>({
    groups: {
      admin: 2189,
      education: 2221,
      health: 363,
      rivers: 14935,
      roads: 294,
    },
    searchCount: 4044,
  });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/almora/summary")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data || !data.groups) return;
        setAlmoraSummary({
          source: data.source,
          groups: data.groups,
          searchCount: Number(data.counts?.search || 4044),
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const buildAlmoraPilotUrl = (opts?: { group?: string | null; bm?: string; q?: string }) => {
    const sp = new URLSearchParams();
    const g = opts && "group" in opts ? opts.group : almoraPilotGroup;
    const bm = opts?.bm || almoraPilotBm;
    const q = opts && "q" in opts ? opts.q : almoraPilotQuery;
    if (g) sp.set("group", g);
    if (bm && bm !== "sat") sp.set("bm", bm);
    if (q && q.trim().length >= 2) sp.set("q", q.trim());
    const qs = sp.toString();
    return qs ? `/almora-pilot-map.html?${qs}` : "/almora-pilot-map.html";
  };

  const openAlmoraPilot = (groupId?: string, opts?: { bm?: "sat" | "osm" | "topo"; q?: string }) => {
    setAlmoraPilotGroup(groupId || null);
    if (opts?.bm) setAlmoraPilotBm(opts.bm);
    setAlmoraPilotQuery(opts?.q || "");
    setShowAlmoraPilotModal(true);
  };

  useEffect(() => {
    if (!showAlmoraPilotModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowAlmoraPilotModal(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showAlmoraPilotModal]);

  // Events filter state
  const allEvents = useMemo(() => getAllEvents(), []);
  const availableYears = useMemo(() => getEventYears(), []);
  const [eventCategory, setEventCategory] = useState("All");
  const [eventYear, setEventYear] = useState("All");
  const [eventSearch, setEventSearch] = useState("");
  const [visibleEvents, setVisibleEvents] = useState(6);

  // Contact form state (preserves FormSubmit + Netlify + Gmail/WhatsApp fallback)
  const hiddenContactFormRef = useRef<HTMLFormElement>(null);
  const [contactSent, setContactSent] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    subject: selectedSubject as string,
    message: "",
  });

  useEffect(() => {
    setContactData((prev) => ({ ...prev, subject: selectedSubject }));
    setContactSent(false);
    setContactError(null);
  }, [selectedSubject]);

  const filteredServices = useMemo(() => {
    if (serviceView === "all") return localizedServices;
    if (serviceView === "geospatial") {
      return localizedServices.filter((s) => ["01", "03", "09", "10"].includes(s.id));
    }
    if (serviceView === "planning") {
      return localizedServices.filter((s) => ["04", "05", "06", "07", "08"].includes(s.id));
    }
    return localizedServices.filter((s) => ["02", "11", "12"].includes(s.id));
  }, [serviceView, localizedServices]);

  const filteredEvents = useMemo(() => {
    return allEvents.filter((ev) => {
      if (eventCategory !== "All" && ev.category !== eventCategory) return false;
      if (eventYear !== "All" && new Date(ev.date).getFullYear().toString() !== eventYear) return false;
      if (eventSearch.trim() !== "") {
        const q = eventSearch.toLowerCase().trim();
        const locEv = getLocalizedEvent(ev, language);
        return (
          ev.title.toLowerCase().includes(q) ||
          ev.location.toLowerCase().includes(q) ||
          ev.summary.toLowerCase().includes(q) ||
          locEv.title.toLowerCase().includes(q) ||
          locEv.location.toLowerCase().includes(q) ||
          locEv.summary.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allEvents, eventCategory, eventYear, eventSearch, language]);

  const displayedEvents = useMemo(
    () => filteredEvents.slice(0, visibleEvents).map((ev) => ({ raw: ev, localized: getLocalizedEvent(ev, language) })),
    [filteredEvents, visibleEvents, language]
  );

  const researchReports = useMemo(() => localizedProjects.slice(0, 3), [localizedProjects]);
  const remainingProjects = useMemo(
    () =>
      PROJECTS_DATA.slice(3).map((base, idx) => ({
        baseCategory: base.category,
        item: localizedProjects[idx + 3] ?? base,
      })),
    [localizedProjects]
  );
  const filteredProjects = useMemo(
    () =>
      projectFilter === "All"
        ? remainingProjects.map((entry) => entry.item)
        : remainingProjects.filter((entry) => entry.baseCategory === projectFilter).map((entry) => entry.item),
    [projectFilter, remainingProjects]
  );

  const mailSubject = `[GEOVERSED Portal Message] ${contactData.subject || "General Inquiry"} - ${contactData.name || "Visitor"}`;
  const mailBody = `Dear GEOVERSED Team,

Message submitted through the portal:

SENDER NAME: ${contactData.name}
EMAIL: ${contactData.email}
SUBJECT: ${contactData.subject}
TIMESTAMP: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} (IST)

MESSAGE CONTENT:
${contactData.message}

--
GEOVERSED PLAYGROUND AI SOLUTION (OPC) PVT LTD`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    `${PRIMARY_MAILBOX},${CC_MAILBOX}`
  )}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `*GEOVERSED Contact Message*\n\n*Name:* ${contactData.name}\n*Email:* ${contactData.email}\n*Subject:* ${contactData.subject}\n*Message:*\n${contactData.message}`
  )}`;

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (contactData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactData.email.trim());
    if (!emailOk) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (contactData.message.trim().length < 10) {
      nextErrors.message = "Please include a brief summary of your requirement (at least 10 characters).";
    }

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setContactLoading(true);
    let delivered = false;

    try {
      hiddenContactFormRef.current?.submit();
      delivered = true;
    } catch {
      // Ignore native bridge error
    }

    try {
      const netlifyParams = new URLSearchParams();
      netlifyParams.append("form-name", "contact-inquiry");
      netlifyParams.append("name", contactData.name.trim());
      netlifyParams.append("email", contactData.email.trim());
      netlifyParams.append("subject", contactData.subject);
      netlifyParams.append("message", contactData.message.trim());
      netlifyParams.append("recipient_mailbox", PRIMARY_MAILBOX);
      netlifyParams.append("recipient_secondary", CC_MAILBOX);
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: netlifyParams.toString(),
      });
      if (res.ok) delivered = true;
    } catch {
      // Ignored in non-Netlify environments
    }

    const payload = {
      _subject: mailSubject,
      _replyto: contactData.email.trim(),
      _captcha: "false",
      _template: "table",
      recipient_target: `${CC_MAILBOX}, ${PRIMARY_MAILBOX}`,
      sender_name: contactData.name.trim(),
      sender_email: contactData.email.trim(),
      subject: contactData.subject,
      message: contactData.message.trim(),
      submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };

    try {
      const res1 = await fetch(`https://formsubmit.co/ajax/${CC_MAILBOX}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, _cc: PRIMARY_MAILBOX }),
      });
      if (res1.ok) delivered = true;
    } catch {
      // Handled below
    }

    try {
      const res2 = await fetch(`https://formsubmit.co/ajax/${PRIMARY_MAILBOX}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, _cc: CC_MAILBOX }),
      });
      if (res2.ok) delivered = true;
    } catch {
      // Handled below
    } finally {
      setContactLoading(false);
      if (delivered) {
        setContactSent(true);
      } else {
        setContactError(
          "We could not submit the form automatically right now. Please send your inquiry directly via email or WhatsApp below."
        );
      }
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const sections: ScrollGlobeSection[] = [
    // 1. HERO + PROOF STRIP
    {
      id: "home",
      badge: t("badge.welcome"),
      align: "left",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="max-w-3xl text-left">
          <p className="text-xs sm:text-sm font-medium text-primary mb-4">
            GEOVERSED Playground AI Solution (OPC) Pvt. Ltd. · Almora, Uttarakhand
          </p>

          <h1
            id="hero-main-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight text-balance text-foreground mb-5"
          >
            Digital GIS and AI Solutions for{" "}
            <span className="text-primary">Smarter Governance</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-[60ch] mb-8">
            We build Web-GIS platforms, spatial intelligence tools, and capacity-building programmes for government departments, researchers, and enterprises across Uttarakhand and the Himalayas.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-start gap-3 mb-10">
            <div className="flex flex-col items-stretch sm:items-start gap-2 w-full sm:w-auto">
              <button
                id="hero-request-proposal-btn"
                type="button"
                onClick={() => onOpenQuote(undefined, "Web GIS Portal")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm sm:text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
              >
                <ButtonIcon3D variant="proposal" />
                <span>Request a Proposal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-slate-600 text-center sm:text-left">
                Reply within one working day · Almora, Uttarakhand
              </span>
            </div>

            <button
              id="hero-view-projects-btn"
              type="button"
              onClick={onReturnToSatellite}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg border border-border bg-white/95 hover:bg-accent text-foreground font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-center sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <ButtonIcon3D variant="hq" />
              <span>Office Headquarter</span>
            </button>
          </div>
        </div>
      ),
    },

    // 2. LIVE DEMO SHOWCASE ("See It Live")
    {
      id: "live-demos",
      badge: "See It Live",
      align: "center",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-8 text-left">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium text-primary mb-2">
              Live Web-GIS Portals
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
              See It Live
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-[65ch]">
              Explore operational geospatial portals built for district planners and state administrators across Uttarakhand.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal>
              <article className="group h-full flex flex-col rounded-2xl border border-[#1e4d33] bg-[#071a12] overflow-hidden shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#4ade80]/70">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0a2418] border-b border-[#1e4d33]">
                  <img
                    src={uttarakhandGeoportalImg}
                    alt="Uttarakhand GIS Portal interactive choropleth map covering 13 districts"
                    width={1917}
                    height={913}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5 bg-[#071a12]">
                  <div>
                    <p className="text-xs font-medium text-[#4ade80] mb-1.5">
                      Statewide Platform · 13 Districts
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#ecfdf5] tracking-tight mb-2">
                      Uttarakhand GIS Portal
                    </h3>
                    <p className="text-sm text-[#a7c4b5] leading-relaxed max-w-[60ch]">
                      Consolidates 13 independently hosted district GIS portals and 2011 Census datasets into one comparative planning dashboard.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#1e4d33] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href="https://uttarakhand-geo-portal.onrender.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#4ade80] text-[#052e16] hover:bg-[#86efac] text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071a12]"
                    >
                      <span>Open Live Portal</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(undefined, "Web GIS Portal")}
                      className="text-sm font-medium text-[#86efac] hover:text-[#ecfdf5] transition-colors cursor-pointer"
                    >
                      Request a similar portal
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delayMs={80}>
              <article className="group h-full flex flex-col rounded-2xl border border-[#1e4d33] bg-[#071a12] overflow-hidden shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#4ade80]/70">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a2418] border-b border-[#1e4d33]">
                  {/* Dark forest-emerald split-screen GIS preview */}
                  <div className="absolute inset-0 flex flex-col">
                    {/* Mini Header */}
                    <div className="px-3.5 py-2 bg-gradient-to-b from-[#0d2f1f] to-[#071a12] border-b border-[#1e4d33] flex items-center justify-between gap-2 shrink-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80] shrink-0" aria-hidden="true" />
                        <span className="text-[10px] font-extrabold tracking-[0.14em] uppercase text-[#86efac] truncate">
                          GEOVERSED
                        </span>
                        <span className="hidden sm:inline text-[10px] text-[#a7c4b5] truncate">
                          Almora Pilot Map
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#0d2b1d] border border-[#1e4d33] text-[9px] font-mono text-[#4ade80] shrink-0">
                        Leaflet 1.9.4 · Canvas
                      </span>
                    </div>

                    {/* Mini Split Body */}
                    <div className="flex-1 flex min-h-0">
                      {/* Functional Mini Sidebar backed by Shapefile.Almora */}
                      <div className="w-[38%] sm:w-[36%] bg-[#0a2418] border-r border-[#1e4d33] p-2 flex flex-col justify-between gap-1.5 shrink-0 overflow-hidden">
                        <div className="space-y-1 min-h-0 overflow-y-auto pr-0.5">
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              openAlmoraPilot("admin", { q: almoraMiniSearch });
                            }}
                            className="flex gap-1"
                          >
                            <input
                              type="search"
                              value={almoraMiniSearch}
                              onChange={(e) => setAlmoraMiniSearch(e.target.value)}
                              placeholder={`Search ${almoraSummary.searchCount.toLocaleString("en-IN")}...`}
                              aria-label="Search Almora Pilot Map places"
                              className="w-full min-w-0 px-2 py-1 rounded bg-[#0d2b1d] border border-[#1e4d33] focus:border-[#4ade80] text-[9px] text-[#ecfdf5] placeholder:text-[#a7c4b5] outline-none"
                            />
                            <button
                              type="submit"
                              title="Search on live map"
                              aria-label="Search on live map"
                              className="px-1.5 rounded bg-[#0d2b1d] border border-[#1e4d33] hover:border-[#4ade80] text-[#4ade80] text-[9px] font-bold cursor-pointer shrink-0"
                            >
                              Go
                            </button>
                          </form>
                          {[
                            { id: "admin", color: "#4ade80", label: "Administration" },
                            { id: "education", color: "#34d399", label: "Education" },
                            { id: "health", color: "#fb7185", label: "Health" },
                            { id: "rivers", color: "#38bdf8", label: "Rivers & Streams" },
                            { id: "roads", color: "#fbbf24", label: "Roads" },
                          ].map((g) => (
                            <button
                              key={g.id}
                              type="button"
                              onClick={() => openAlmoraPilot(g.id)}
                              className="w-full px-1.5 py-[3px] rounded bg-[#0d2b1d] border border-[#1e4d33] hover:bg-[#17452c] hover:border-[#4ade80]/80 flex items-center justify-between gap-1 transition-colors cursor-pointer text-left"
                              title={`Open ${g.label} layer on the live map`}
                            >
                              <span className="flex items-center gap-1 min-w-0">
                                <span
                                  className="w-1.5 h-1.5 rounded-[2px] shrink-0"
                                  style={{ backgroundColor: g.color }}
                                  aria-hidden="true"
                                />
                                <span className="text-[8.5px] font-semibold text-[#ecfdf5] truncate">
                                  {g.label}
                                </span>
                              </span>
                              <span className="text-[7.5px] font-mono text-[#a7c4b5] shrink-0 tabular-nums">
                                {(almoraSummary.groups[g.id] ?? 0).toLocaleString("en-IN")}
                              </span>
                            </button>
                          ))}
                        </div>
                        <div className="flex gap-1 pt-0.5 shrink-0">
                          {([
                            { id: "sat", label: "Sat", flex: "flex-1" },
                            { id: "osm", label: "OSM", flex: "flex-[1.35]" },
                            { id: "topo", label: "Topo", flex: "flex-1" },
                          ] as const).map((bm) => {
                            const active = almoraPilotBm === bm.id;
                            return (
                              <button
                                key={bm.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => {
                                  setAlmoraPilotBm(bm.id);
                                  openAlmoraPilot(undefined, { bm: bm.id });
                                }}
                                className={`${bm.flex} text-center py-0.5 rounded text-[8px] cursor-pointer transition-colors ${
                                  active
                                    ? "bg-[#4ade80] text-[#052e16] font-bold hover:bg-[#86efac]"
                                    : "bg-[#0d2b1d] border border-[#1e4d33] text-[#ecfdf5] font-semibold hover:border-[#4ade80]"
                                }`}
                              >
                                {bm.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Mini Terrain Map */}
                      <div className="relative flex-1 overflow-hidden">
                        <img
                          src={almoraPilotTerrainImg}
                          alt="Dark emerald satellite terrain preview of District Almora Himalayas"
                          width={1280}
                          height={720}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-[#071a12]/25 pointer-events-none" aria-hidden="true" />
                        {/* Pulsing HQ Beacon */}
                        <div className="absolute top-[52%] left-[54%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
                          <span className="relative flex h-4 w-4">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75" />
                            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#4ade80] border-2 border-[#071a12] shadow-[0_0_12px_#4ade80]" />
                          </span>
                          <span className="mt-1 px-2 py-0.5 rounded bg-[#0f3121]/95 border border-[#1e4d33] text-[9px] font-semibold text-[#86efac] whitespace-nowrap shadow-md">
                            Almora HQ · 29.59°N
                          </span>
                        </div>
                        {/* Mini Zoom Bar */}
                        <div className="absolute top-2.5 left-2.5 flex flex-col rounded overflow-hidden border border-[#1e4d33] bg-[#0f3121] text-[#86efac] text-[10px] font-bold leading-none pointer-events-none">
                          <span className="px-1.5 py-1 border-b border-[#1e4d33]">+</span>
                          <span className="px-1.5 py-1">−</span>
                        </div>
                        {/* Mini Metric Scale */}
                        <div className="absolute bottom-2 left-2.5 px-1.5 py-0.5 bg-[#071a12]/80 border-b-2 border-[#4ade80] text-[8px] font-mono text-[#ecfdf5] pointer-events-none">
                          10 km
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-medium text-[#4ade80] mb-1.5">
                      Shapefile.Almora · 21 Sanitized Layers
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#ecfdf5] tracking-tight mb-2">
                      Almora Pilot Map — <span className="text-[#4ade80]">See It Live</span>
                    </h3>
                    <p className="text-sm text-[#a7c4b5] leading-relaxed max-w-[60ch]">
                      Connected to the Almora shapefile database covering 11 blocks, 9 tehsils, 2,167 villages, 2,221 education points, 363 health facilities, 14,935 river segments, and 294 roads.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#1e4d33] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={buildAlmoraPilotUrl({ group: null, q: "" })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#4ade80] text-[#052e16] hover:bg-[#86efac] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071a12]"
                    >
                      <span>Open Live Map</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      ),
    },

    // 3. ABOUT (Concise 3-card summary; full 15 e-MOA clauses live in Charter)
    {
      id: "about",
      badge: t("badge.about"),
      align: "center",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-10 text-left">
          <Reveal className="w-full">
            <p className="text-xs font-medium text-primary mb-2">
              {t("about.badge")}
            </p>
            <h2 className="w-full text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
              {t("about.title")}
            </h2>
            <p className="w-full text-sm sm:text-base text-slate-700 leading-relaxed text-balance">
              {t("about.description")}
            </p>
          </Reveal>

          {/* 3-card concise summary: Vision, Mission, Legal Registration */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Reveal className="h-full">
              <article
                id="vision"
                className="h-full flex flex-col rounded-2xl border border-border bg-white overflow-hidden scroll-mt-24 shadow-xs"
              >
                <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-border/70">
                  <img
                    src={visionBannerImg}
                    alt={t("about.visionImgAlt")}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-primary mb-2">
                    01 · {t("about.vision.title")}
                  </p>
                  <h3 className="text-xl font-bold text-foreground tracking-tight leading-snug mb-2.5">
                    {t("about.vision.heading")}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {t("about.vision.text")}
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delayMs={60} className="h-full">
              <article
                id="mission"
                className="h-full flex flex-col rounded-2xl border border-border bg-white overflow-hidden scroll-mt-24 shadow-xs"
              >
                <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-border/70">
                  <img
                    src={missionBannerImg}
                    alt={t("about.missionImgAlt")}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-primary mb-2">
                    02 · {t("about.mission.title")}
                  </p>
                  <h3 className="text-xl font-bold text-foreground tracking-tight leading-snug mb-2.5">
                    {t("about.mission.heading")}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {t("about.mission.text")}
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delayMs={120} className="h-full">
              <article
                id="objective"
                className="h-full flex flex-col rounded-2xl border border-border bg-white overflow-hidden scroll-mt-24 shadow-xs"
              >
                <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-border/70">
                  <img
                    src={objectivesBannerImg}
                    alt="Corporate Registration and Statutory Charter — GEOVERSED Playground AI Solution (OPC) Pvt. Ltd."
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-primary mb-2">
                      03 · Corporate Registration
                    </p>
                    <h3 className="text-xl font-bold text-foreground tracking-tight leading-snug mb-2.5">
                      MCA-registered OPC, RoC Uttarakhand
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Incorporated under the Companies Act, 2013 (Ministry of Corporate Affairs, Govt. of India) with statutory forms INC-33 and INC-34. View all 15 Memorandum of Association clauses and governance filings in our Corporate Charter.
                    </p>
                  </div>
                  <div className="pt-5 mt-5 border-t border-border/70 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCharterTab("objects");
                        scrollTo("corporate-charter");
                      }}
                      className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>View Full Charter &amp; 15 Clauses</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href="/reports/Certificate_of_incorporation.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline px-1"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Incorporation Certificate (PDF)</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      ),
    },

    // 3. CORE SERVICES (12 Capabilities)
    {
      id: "services",
      badge: t("badge.services"),
      align: "left",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-10 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-primary mb-2">
                {t("services.badge")}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
                {t("services.title")}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {t("services.subtitle")}
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-muted border border-border/60 self-start lg:self-end shrink-0">
              {[
                { id: "all" as const, label: t("services.filterAllShort") },
                { id: "geospatial" as const, label: t("services.filterGeospatial") },
                { id: "planning" as const, label: t("services.filterPlanning") },
                { id: "research" as const, label: t("services.filterEducation") },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setServiceView(tab.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                    serviceView === tab.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                id={`service-card-${service.id}`}
                role="button"
                tabIndex={0}
                onClick={() => onOpenServiceDetails(service)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenServiceDetails(service);
                  }
                }}
                aria-label={`${t("services.viewSpecsAria")} ${service.title}`}
                className="group flex flex-col rounded-xl border border-border bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md scroll-mt-24 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-border/60">
                  <img
                    src={SERVICE_BANNERS[service.id] || service1Banner}
                    alt={service.title}
                    width={640}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                      <span className="font-semibold text-primary tabular-nums">{service.id}.</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{service.category}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-5">
                      {service.description}
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-border/60 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenServiceDetails(service);
                      }}
                      className="text-xs font-medium text-foreground hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t("services.viewSpecifications")}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenQuote(service);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>{t("services.requestQuote")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <LinkedInUpdatesSection />
        </div>
      ),
    },

    // 4. EVENTS & WORKSHOPS
    {
      id: "events",
      badge: t("badge.events"),
      align: "right",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-8 text-left">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-primary mb-2">
              {t("events.badge")}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
              {t("events.title")}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t("events.subtitle")}
            </p>
          </div>

          {/* Search & Filters */}
          <div className="rounded-xl border border-border/80 bg-white p-4 space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={eventSearch}
                  onChange={(e) => {
                    setEventSearch(e.target.value);
                    setVisibleEvents(6);
                  }}
                  placeholder={t("events.searchPlaceholder")}
                  aria-label={t("events.searchAria")}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary"
                />
              </div>

              <div className="relative sm:w-44 shrink-0">
                <Calendar className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={eventYear}
                  onChange={(e) => {
                    setEventYear(e.target.value);
                    setVisibleEvents(6);
                  }}
                  aria-label={t("events.yearAria")}
                  className="w-full appearance-none pl-9 pr-8 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary cursor-pointer"
                >
                  <option value="All">{t("events.allYears")}</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr.toString()}>
                      {yr}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {(eventCategory !== "All" || eventYear !== "All" || eventSearch !== "") && (
                <button
                  type="button"
                  onClick={() => {
                    setEventCategory("All");
                    setEventYear("All");
                    setEventSearch("");
                    setVisibleEvents(6);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-border bg-background hover:bg-accent text-xs font-medium text-foreground cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t("events.reset")}</span>
                </button>
              )}
            </div>

            <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5 pb-1 sm:pb-0">
              <button
                type="button"
                onClick={() => {
                  setEventCategory("All");
                  setVisibleEvents(6);
                }}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0",
                  eventCategory === "All"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border/80 text-slate-700 hover:text-foreground"
                )}
              >
                {t("events.all")} ({allEvents.length})
              </button>
              {EVENT_CATEGORIES.map((cat) => {
                const count = allEvents.filter((e) => e.category === cat).length;
                if (count === 0) return null;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setEventCategory(cat);
                      setVisibleEvents(6);
                    }}
                    className={cn(
                      "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0",
                      eventCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-background border border-border/80 text-slate-700 hover:text-foreground"
                    )}
                  >
                    {getLocalizedEventCategory(cat, language)} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-slate-600 tabular-nums">
            {`${t("events.showing")} ${displayedEvents.length} ${t("events.of")} ${filteredEvents.length} ${t("events.eventsWord")}`}
          </p>

          {filteredEvents.length === 0 ? (
            <div className="rounded-xl border border-border bg-white p-10 text-center">
              <h3 className="text-base font-semibold text-foreground mb-1">{t("events.noResults")}</h3>
              <p className="text-sm text-muted-foreground">{t("events.tryAdjusting")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedEvents.map(({ raw: ev, localized: locEv }) => {
                const thumb = resolveImageUrl(ev.cover, "thumb");
                const photoCount = ev.photos?.length || 0;
                const videoCount = ev.videos?.length || 0;
                return (
                  <a
                    key={ev.id}
                    href={`#events/${ev.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectEvent(ev);
                    }}
                    className="group flex flex-col rounded-xl border border-border bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-border/60">
                      {isVideoUrl(thumb) ? (
                        <video
                          src={thumb}
                          muted
                          playsInline
                          preload="none"
                          poster={ev.photos?.[0] ? resolveImageUrl(ev.photos[0], "thumb") : undefined}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={thumb}
                          alt={locEv.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mb-2">
                          <span className="font-medium text-primary">{getLocalizedEventCategory(ev.category, language)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{formatDate(ev.date)}</span>
                        </div>
                        <h3 className="text-base font-semibold text-foreground leading-snug line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                          {locEv.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                          {locEv.summary}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-2 tabular-nums">
                          {photoCount > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <ImageIcon className="w-3.5 h-3.5" />
                              {photoCount}
                            </span>
                          )}
                          {videoCount > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Video className="w-3.5 h-3.5" />
                              {videoCount}
                            </span>
                          )}
                        </span>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {t("events.viewDetails")}
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}

          {visibleEvents < filteredEvents.length && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleEvents((prev) => prev + 6)}
                className="px-6 py-2.5 rounded-lg border border-border bg-white hover:bg-accent text-sm font-medium text-foreground transition-colors cursor-pointer whitespace-nowrap"
              >
                {t("events.loadMore")} (+{Math.min(6, filteredEvents.length - visibleEvents)})
              </button>
            </div>
          )}
        </div>
      ),
    },

    // 5. PROJECTS & LIVE DEPLOYMENTS
    {
      id: "projects",
      badge: t("badge.projects"),
      align: "center",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-12 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-primary mb-2">
                Focus Areas · National Mission Alignment
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
                {t("projects.title")}
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-[65ch]">
                Our technical workflows align with major national planning priorities across connectivity, springshed security, and river basin restoration.
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-muted border border-border/60 self-start md:self-end shrink-0">
              {[
                { key: "All", label: t("projects.filterAll") },
                { key: "Infrastructure", label: t("projects.filterInfra") },
                { key: "Hydrology", label: t("projects.filterHydro") },
                { key: "Environment", label: t("projects.filterEnv") },
              ].map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setProjectFilter(filter.key)}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                    projectFilter === filter.key
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((item) => (
              <article
                key={item.id}
                id={`project-card-${item.id}`}
                className="flex flex-col justify-between p-6 rounded-xl border border-border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md scroll-mt-24"
              >
                <div>
                  <div className="text-xs text-slate-600 mb-3 flex flex-wrap items-center gap-1.5">
                    <span className="font-medium text-primary">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.region}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground leading-snug mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-600 font-medium">{item.tag}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote(
                        undefined,
                        item.category === "Infrastructure"
                          ? "Web GIS Portal"
                          : "Remote Sensing / LULC"
                      )
                    }
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <span>{t("projects.inquireBtn")}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Notable Live Deployments */}
          <div className="space-y-6 pt-4">
            <div className="border-b border-border/70 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h3 className="text-2xl font-bold text-foreground tracking-tight">
                  {t("projects.notableTitle")}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("projects.notableSubtitle")}
                </p>
              </div>
              <span className="text-xs text-slate-600 font-medium tabular-nums">
                {`${localizedFeaturedWork.length} ${t("projects.featuredSystems")}`}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {localizedFeaturedWork.map((work) => {
                const liveUrl = work.demoUrl || work.linkUrl;
                return (
                  <article
                    key={work.id}
                    className="group flex flex-col rounded-xl border border-border bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                  >
                    {work.image && (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-border/60">
                        <img
                          src={work.image}
                          alt={work.title}
                          width={640}
                          height={400}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1.5">
                          <span className="font-medium text-primary">{work.metrics || work.category}</span>
                          {work.period && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{work.period}</span>
                            </>
                          )}
                        </div>
                        <h4 className="text-base font-semibold text-foreground leading-snug mb-2">
                          {work.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {work.description}
                        </p>
                      </div>
                      {liveUrl && (
                        <div className="mt-4 pt-3 border-t border-border/60">
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline whitespace-nowrap"
                          >
                            <span>{t("projects.openLivePortal")}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      ),
    },

    // 6. INSIGHTS & OFFICIAL REPORTS
    {
      id: "insights",
      badge: t("badge.insights"),
      align: "left",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-10 text-left">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-primary mb-2">
              {t("insights.badge")}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
              {t("insights.title")}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t("insights.subtitle")}
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-border/70">
              <h3 className="text-xl font-semibold text-foreground">
                {t("insights.dprHeading")}
              </h3>
              <span className="text-xs text-muted-foreground">{t("insights.dprBadge")}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {researchReports.map((item) => (
                <article
                  key={item.id}
                  id={`project-card-${item.id}`}
                  className="flex flex-col justify-between p-6 rounded-xl border border-border/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md scroll-mt-24"
                >
                  <div>
                    <div className="text-xs text-muted-foreground mb-3 flex flex-wrap items-center gap-1.5">
                      <span className="font-medium text-primary">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.region}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-semibold text-foreground leading-snug mb-2.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {item.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                    {item.reportUrl ? (
                      <a
                        href={item.reportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{t("insights.openReport")}</span>
                      </a>
                    ) : (
                      <span className="text-muted-foreground">{item.tag}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenQuote(undefined, "Remote Sensing / LULC")}
                      className="text-foreground hover:text-primary font-medium cursor-pointer whitespace-nowrap"
                    >
                      {t("projects.inquireBtn")}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground pb-3 border-b border-border/70">
              {t("insights.articlesHeading")}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {localizedInsights.map((article) => (
                <article
                  key={article.id}
                  id={`insight-article-${article.id}`}
                  className="flex flex-col justify-between p-6 rounded-xl border border-border/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 scroll-mt-24"
                >
                  <div>
                    <div className="text-xs text-muted-foreground mb-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="font-medium text-primary">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h4 className="text-base font-semibold text-foreground leading-snug mb-2">
                      {article.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {article.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenServiceDetails(localizedServices[0])}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline cursor-pointer self-start"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{article.buttonText}</span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // 7. DIRECTOR & LEADERSHIP
    {
      id: "director",
      badge: t("badge.director"),
      align: "right",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-10 text-left">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-primary mb-2">{t("director.badge")}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
              {t("director.title")}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t("director.subtitle")}
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div
                className="relative group w-56 h-68 sm:w-64 sm:h-80 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-xl"
                tabIndex={0}
                aria-label={`${localizedDirectorProfile.name} — hover to view visiting card`}
              >
                <div className="w-full h-full rounded-xl overflow-hidden border border-border/80 bg-slate-100 cursor-pointer transition-shadow duration-200 group-hover:shadow-md">
                  {!directorImgFailed ? (
                    <img
                      src={directorPhotoImg}
                      alt={localizedDirectorProfile.name}
                      loading="lazy"
                      decoding="async"
                      onError={() => setDirectorImgFailed(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
                      <span className="text-4xl font-bold mb-2">{localizedDirectorProfile.avatarFallbackInitials}</span>
                      <span className="text-sm font-medium">{localizedDirectorProfile.name}</span>
                    </div>
                  )}
                </div>

                {/* Hover Visiting Card (read-only, no Edit button) */}
                <div
                  className="pointer-events-none opacity-0 scale-95 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:pointer-events-auto absolute z-40 left-1/2 -translate-x-1/2 top-full pt-3 w-[min(90vw,440px)] lg:w-[460px] lg:left-full lg:translate-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:pt-0 lg:pl-4"
                >
                  <VisitingCard />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-2">
                <span className="font-medium text-primary">{localizedDirectorProfile.designation}</span>
                <span aria-hidden="true">·</span>
                <span>{localizedDirectorProfile.location}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                {localizedDirectorProfile.name}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
                <p className="text-justify">
                  Geoversed Playground AI Solution (OPC) Pvt. Ltd., headquartered in Almora, Uttarakhand, is led by its CEO &amp; Director, Mr. Varun Rawat, a Chief Geospatial Solutions Architect, Chief Strategist, Principal Technologist, Head of Geospatial Engineering and Visionary Technical Founder dedicated to transforming business, governance and ecological planning through spatial intelligence. Under his leadership, the company builds high-performance SAAS-based digital solutions for B2B, B2C, and B2G clients, hydrological modelling systems, and AI-assisted geospatial frameworks that turn location data into decisions.
                </p>
                <p className="text-justify">
                  With extensive field and technical experience across the fragile Himalayan terrain, Mr. Rawat has spearheaded vital initiatives including springshed mapping, town carrying-capacity evaluations, and disaster mitigation, digital dashboards and web portals for state departments, municipal bodies, and academic research institutions.
                </p>
                <p className="text-justify">
                  As CEO &amp; Director, Mr. Rawat holds core responsibility for the company’s vision and strategy, business growth across B2B, B2C, and B2G segments, and oversight of product and technology delivery. He ensures governance, statutory and financial compliance, and accountability for quality and timelines, represents Geoversed before government departments, academic institutions, and industry partners, and leads team mentoring, GIS training, and capacity-building initiatives that strengthen the region’s geospatial ecosystem.
                </p>
              </div>
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href={localizedDirectorProfile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background hover:bg-accent text-sm font-medium text-foreground transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-4 h-4 text-primary" />
                  <span>{t("director.linkedin")}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Director Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {localizedDirectorStats.map((stat) => (
              <div
                key={stat.id}
                className="p-5 rounded-xl border border-border/80 bg-white"
              >
                <div className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="text-sm font-medium text-foreground mt-1">{stat.label}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Technical Capabilities Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {localizedDirectorSkills.map((cat) => (
              <div
                key={cat.id}
                className="p-5 rounded-xl border border-border/80 bg-white"
              >
                <h4 className="text-sm font-semibold text-foreground mb-3 pb-2 border-b border-border/60">
                  {cat.title}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                  {cat.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // 8. CORPORATE CHARTER & GOVERNANCE
    {
      id: "corporate-charter",
      badge: t("badge.charter"),
      align: "left",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-8 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-primary mb-2">
                {t("charter.badge")}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
                {t("charter.title")}
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-muted border border-border/60 self-start lg:self-end shrink-0">
              {[
                { id: "profile" as const, label: t("about.tab.profile") },
                { id: "objects" as const, label: t("about.tab.objects") },
                { id: "missions" as const, label: t("about.tab.missions") },
                { id: "governance" as const, label: t("about.tab.governance") },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCharterTab(tab.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                    charterTab === tab.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {charterTab === "profile" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-border/80 bg-white flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground tracking-tight">
                    {t("charter.profileHeading")}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {t("charter.profileP1Before")}{" "}
                    <strong className="text-foreground font-semibold">{t("company.name")}</strong>{" "}
                    {t("charter.profileP1After")}
                  </p>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {t("charter.profileP2")}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-5 border-t border-border/70">
                  <div>
                    <div className="text-2xl font-bold text-foreground tabular-nums">13</div>
                    <div className="text-xs text-muted-foreground">{t("charter.metric1")}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground tabular-nums">53,483</div>
                    <div className="text-xs text-muted-foreground">{t("charter.metric2")}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground tabular-nums">100%</div>
                    <div className="text-xs text-muted-foreground">{t("charter.metric3")}</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-border/80 bg-white flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="pb-3 border-b border-border/70 flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">{t("charter.incData")}</span>
                    <span className="text-xs text-muted-foreground">{t("charter.govtOfIndia")}</span>
                  </div>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">{t("charter.legalEntity")}</dt>
                      <dd className="font-semibold text-foreground mt-0.5">{t("company.name")}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <dt className="text-xs text-muted-foreground">{t("charter.structure")}</dt>
                        <dd className="font-medium text-foreground mt-0.5">{t("charter.opcStructure")}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted-foreground">{t("charter.statutoryForms")}</dt>
                        <dd className="font-medium text-foreground mt-0.5">INC-33 · INC-34</dd>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <dt className="text-xs text-muted-foreground">{t("charter.rocState")}</dt>
                        <dd className="font-medium text-foreground mt-0.5">{t("charter.uttarakhand")}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted-foreground">{t("charter.founderDirector")}</dt>
                        <dd className="font-medium text-foreground mt-0.5">{localizedDirectorProfile.name}</dd>
                      </div>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">{t("charter.registeredOffice")}</dt>
                      <dd className="text-foreground mt-0.5 text-xs sm:text-sm">
                        {t("charter.registeredAddress")}
                      </dd>
                    </div>
                  </dl>
                </div>
                <a
                  href="/reports/Certificate_of_incorporation.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm font-medium transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t("charter.openCertificatePdf")}</span>
                </a>
              </div>
            </div>
          )}

          {charterTab === "objects" && (
            <div className="space-y-8 rounded-2xl border border-border bg-white p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-border/70">
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {t("about.objective.title")}
                  </h3>
                  <p className="text-sm text-slate-700 mt-1 max-w-[60ch]">
                    {t("about.objective.subtitle")}
                  </p>
                </div>
                <div
                  role="tablist"
                  aria-label={t("about.objective.filterAria")}
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-muted border border-border/60 shrink-0"
                >
                  {[
                    { id: "all" as const, label: t("about.objective.filterAll") },
                    { id: "main" as const, label: t("about.objective.filterMain") },
                    { id: "furtherance" as const, label: t("about.objective.filterFurtherance") },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={objectsFilter === tab.id}
                      onClick={() => setObjectsFilter(tab.id)}
                      className={cn(
                        "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                        objectsFilter === tab.id
                          ? "bg-background text-foreground shadow-sm"
                          : "text-slate-600 hover:text-foreground"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {(objectsFilter === "all" || objectsFilter === "main") && (
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-foreground">
                    {t("about.objective.mainHeading")}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                    {localizedMainObjects.map((obj) => (
                      <div key={obj.id} className="pt-4 border-t border-border/70">
                        <div className="text-xs font-semibold text-primary tabular-nums mb-1.5">
                          {String(obj.id).padStart(2, "0")}.
                        </div>
                        <h5 className="text-sm font-semibold text-foreground mb-1.5">
                          {obj.title}
                        </h5>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {obj.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(objectsFilter === "all" || objectsFilter === "furtherance") && (
                <div className="space-y-4 pt-2">
                  <h4 className="text-sm font-semibold text-foreground">
                    {t("about.objective.furtheranceHeading")}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                    {localizedFurtheranceObjects.map((obj) => (
                      <div key={obj.id} className="pt-4 border-t border-border/70">
                        <div className="text-xs font-semibold text-primary tabular-nums mb-1.5">
                          {String(obj.id).padStart(2, "0")}.
                        </div>
                        <h5 className="text-sm font-semibold text-foreground mb-1.5">
                          {obj.title}
                        </h5>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {obj.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-5 border-t border-border/70 grid grid-cols-1 md:grid-cols-2 gap-4">
                {localizedCoreObjectsSummary.map((obj) => (
                  <div key={obj.number} className="p-4 rounded-xl bg-slate-50 border border-border/70 space-y-1.5">
                    <div className="text-xs text-slate-600 flex items-center gap-2">
                      <span className="font-semibold text-primary tabular-nums">{obj.number}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{obj.clause}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{obj.title}</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">{obj.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {charterTab === "missions" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {localizedNationalMissions.map((m) => (
                <div
                  key={m.name}
                  className="p-5 rounded-xl border border-border/80 bg-white space-y-2"
                >
                  <div className="text-xs font-medium text-primary">{m.domain}</div>
                  <h3 className="text-base font-semibold text-foreground">{m.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          )}

          {charterTab === "governance" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 sm:p-8 rounded-xl border border-border/80 bg-white space-y-3">
                <div className="text-xs font-medium text-primary">{t("charter.gov1Tag")}</div>
                <h3 className="text-xl font-semibold text-foreground">
                  {t("charter.gov1Title")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("charter.gov1Desc")}
                </p>
              </div>
              <div className="p-6 sm:p-8 rounded-xl border border-border/80 bg-white space-y-3">
                <div className="text-xs font-medium text-primary">{t("charter.gov2Tag")}</div>
                <h3 className="text-xl font-semibold text-foreground">
                  {t("charter.gov2Title")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("charter.gov2Desc")}
                </p>
              </div>
            </div>
          )}
        </div>
      ),
    },

    // 9. CONTACT & INQUIRY
    {
      id: "contact",
      badge: t("badge.contact"),
      align: "center",
      widthClass: "max-w-[1280px] mx-auto",
      content: (
        <div className="space-y-10 text-left">
          {/* Hidden iframe & native form bridge for guaranteed FormSubmit delivery */}
          <iframe
            name="contact-formsubmit-hidden-frame"
            id="contact-formsubmit-hidden-frame"
            className="hidden"
            title="Contact FormSubmit Frame"
          />
          <form
            ref={hiddenContactFormRef}
            action={`https://formsubmit.co/${CC_MAILBOX}`}
            method="POST"
            target="contact-formsubmit-hidden-frame"
            className="hidden"
          >
            <input type="hidden" name="_subject" value={mailSubject} />
            <input type="hidden" name="_replyto" value={contactData.email} />
            <input type="hidden" name="_cc" value={PRIMARY_MAILBOX} />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="Sender Name" value={contactData.name} />
            <input type="hidden" name="Sender Email" value={contactData.email} />
            <input type="hidden" name="Subject" value={contactData.subject} />
            <input type="hidden" name="Message" value={contactData.message} />
          </form>

          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-medium text-primary mb-2">{t("contact.badge")}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance mb-3">
              {t("contact.title")}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t("contact.subtitle")}
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            <div className="p-6 sm:p-8 rounded-2xl border border-border bg-white flex flex-col justify-between space-y-8 shadow-xs">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-foreground">{t("contact.headquarters")}</h3>
                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-slate-600 mb-0.5">{t("contact.locationLabel")}</div>
                      <div className="font-medium text-foreground">{t("company.location")}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-0.5 tabular-nums">
                      <div className="text-xs text-slate-600 mb-0.5">{t("contact.phoneLabel")}</div>
                      <a href={`tel:+91${COMPANY_INFO.phone}`} className="block font-medium text-foreground hover:text-primary transition-colors">
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-slate-600 mb-0.5">{t("contact.emailLabel")}</div>
                      <a href={`mailto:${PRIMARY_MAILBOX}`} className="font-medium text-foreground hover:text-primary transition-colors break-all">
                        {PRIMARY_MAILBOX}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-5 border-t border-border/70 text-xs text-slate-600">
                We reply within one working day, Mon–Sat 9 AM–6 PM IST
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <ScrollGlobe
        sections={sections}
        globeConfig={{ positions: GLOBE_POSITIONS }}
        header={header}
        footer={footer}
        className="bg-transparent"
      />

      {showAlmoraPilotModal && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-[#071a12]/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Almora Pilot Map — See It Live"
        >
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-gradient-to-b from-[#0d2f1f] to-[#071a12] border-b border-[#1e4d33] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80] shrink-0" aria-hidden="true" />
              <span className="text-sm sm:text-base font-bold text-[#ecfdf5] truncate">
                Almora Pilot Map — <span className="text-[#4ade80]">See It Live</span>
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={buildAlmoraPilotUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d2b1d] border border-[#1e4d33] text-xs font-semibold text-[#86efac] hover:bg-[#123824] transition-colors"
              >
                <span>Open in new tab</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setShowAlmoraPilotModal(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0d2b1d] border border-[#1e4d33] text-[#ecfdf5] hover:bg-[#17452c] hover:border-[#4ade80] transition-colors cursor-pointer"
                aria-label="Close Almora Pilot Map"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <iframe
            src={buildAlmoraPilotUrl()}
            title="Almora Pilot Map — See It Live | Geoversed"
            className="flex-1 w-full border-0 bg-[#071a12]"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      )}
    </>
  );
};
