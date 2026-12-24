import type { SupportedLanguage } from './LanguageContext';
import type {
  EventCategory,
  EventItem,
  ServiceItem,
  InsightItem,
  DirectorProfile,
  DirectorStat,
  SkillCategory,
  FeaturedWorkItem,
} from '../types';
import type { ProjectItem } from '../data/servicesData';
import {
  SERVICE_TRANSLATIONS,
  SERVICE_DETAIL_TRANSLATIONS,
  PROJECT_TRANSLATIONS,
  INSIGHT_TRANSLATIONS,
  REPORT_TRANSLATIONS,
  type LocalizedServiceDetail,
} from './contentServices';
import {
  MAIN_OBJECTS_TRANSLATIONS,
  FURTHERANCE_OBJECTS_TRANSLATIONS,
  NATIONAL_MISSIONS_TRANSLATIONS,
  CORE_OBJECTS_SUMMARY_TRANSLATIONS,
  DIRECTOR_PROFILE_TRANSLATIONS,
  DIRECTOR_STATS_TRANSLATIONS,
  DIRECTOR_SKILLS_TRANSLATIONS,
  FEATURED_WORK_TRANSLATIONS,
} from './contentCorporate';
import {
  EVENT_CATEGORY_TRANSLATIONS,
  EVENT_TRANSLATIONS,
} from './contentEvents';

export interface ObjectClauseItem {
  id: number;
  title: string;
  text: string;
}

export interface NationalMissionItem {
  name: string;
  domain: string;
  desc: string;
}

export interface CoreObjectSummaryItem {
  number: string;
  title: string;
  clause: string;
  desc: string;
}

export interface ReportItem {
  title: string;
  shortTitle: string;
  region: string;
  pdfUrl: string;
  authors: string;
}

export function getLocalizedService(service: ServiceItem, language: SupportedLanguage): ServiceItem {
  if (language === 'en') return service;
  const tr = SERVICE_TRANSLATIONS[language]?.[service.id];
  if (!tr) return service;
  return {
    ...service,
    title: tr.title,
    description: tr.description,
    category: tr.category,
  };
}

export function getLocalizedServices(services: ServiceItem[], language: SupportedLanguage): ServiceItem[] {
  if (language === 'en') return services;
  return services.map((s) => getLocalizedService(s, language));
}

export function getLocalizedServiceDetail(
  serviceId: string,
  language: SupportedLanguage
): LocalizedServiceDetail | undefined {
  if (language === 'en') return undefined;
  return SERVICE_DETAIL_TRANSLATIONS[language]?.[serviceId];
}

export function getLocalizedProjects(projects: ProjectItem[], language: SupportedLanguage): ProjectItem[] {
  if (language === 'en') return projects;
  const dict = PROJECT_TRANSLATIONS[language];
  if (!dict) return projects;
  return projects.map((p) => {
    const tr = dict[p.id];
    if (!tr) return p;
    return {
      ...p,
      title: tr.title,
      region: tr.region,
      category: tr.category,
      tag: tr.tag,
      summary: tr.summary,
      highlights: tr.highlights ?? p.highlights,
    };
  });
}

export function getLocalizedInsights(insights: InsightItem[], language: SupportedLanguage): InsightItem[] {
  if (language === 'en') return insights;
  const dict = INSIGHT_TRANSLATIONS[language];
  if (!dict) return insights;
  return insights.map((item) => {
    const tr = dict[item.id];
    if (!tr) return item;
    return {
      ...item,
      title: tr.title,
      date: tr.date,
      category: tr.category,
      readTime: tr.readTime,
      excerpt: tr.excerpt,
      buttonText: tr.buttonText,
    };
  });
}

export function getLocalizedReports(reports: ReportItem[], language: SupportedLanguage): ReportItem[] {
  if (language === 'en') return reports;
  const list = REPORT_TRANSLATIONS[language];
  if (!list) return reports;
  return reports.map((rep, idx) => {
    const tr = list[idx];
    if (!tr) return rep;
    return {
      ...rep,
      title: tr.title,
      shortTitle: tr.shortTitle,
      region: tr.region,
      authors: tr.authors,
    };
  });
}

export function getLocalizedMainObjects(items: ObjectClauseItem[], language: SupportedLanguage): ObjectClauseItem[] {
  if (language === 'en') return items;
  const dict = MAIN_OBJECTS_TRANSLATIONS[language];
  if (!dict) return items;
  return items.map((item) => (dict[item.id] ? { ...item, ...dict[item.id] } : item));
}

export function getLocalizedFurtheranceObjects(
  items: ObjectClauseItem[],
  language: SupportedLanguage
): ObjectClauseItem[] {
  if (language === 'en') return items;
  const dict = FURTHERANCE_OBJECTS_TRANSLATIONS[language];
  if (!dict) return items;
  return items.map((item) => (dict[item.id] ? { ...item, ...dict[item.id] } : item));
}

export function getLocalizedNationalMissions(
  items: NationalMissionItem[],
  language: SupportedLanguage
): NationalMissionItem[] {
  if (language === 'en') return items;
  const list = NATIONAL_MISSIONS_TRANSLATIONS[language];
  if (!list) return items;
  return items.map((item, idx) => list[idx] ?? item);
}

export function getLocalizedCoreObjectsSummary(
  items: CoreObjectSummaryItem[],
  language: SupportedLanguage
): CoreObjectSummaryItem[] {
  if (language === 'en') return items;
  const dict = CORE_OBJECTS_SUMMARY_TRANSLATIONS[language];
  if (!dict) return items;
  return items.map((item) => (dict[item.number] ? { ...item, ...dict[item.number] } : item));
}

export function getLocalizedDirectorProfile(
  profile: DirectorProfile,
  language: SupportedLanguage
): DirectorProfile {
  if (language === 'en') return profile;
  const tr = DIRECTOR_PROFILE_TRANSLATIONS[language];
  if (!tr) return profile;
  return {
    ...profile,
    name: tr.name,
    designation: tr.designation,
    company: tr.company,
    roles: tr.roles,
    bio: tr.bio,
    location: tr.location,
  };
}

export function getLocalizedDirectorStats(stats: DirectorStat[], language: SupportedLanguage): DirectorStat[] {
  if (language === 'en') return stats;
  const dict = DIRECTOR_STATS_TRANSLATIONS[language];
  if (!dict) return stats;
  return stats.map((s) => (dict[s.id] ? { ...s, ...dict[s.id] } : s));
}

export function getLocalizedDirectorSkills(
  categories: SkillCategory[],
  language: SupportedLanguage
): SkillCategory[] {
  if (language === 'en') return categories;
  const dict = DIRECTOR_SKILLS_TRANSLATIONS[language];
  if (!dict) return categories;
  return categories.map((cat) => {
    const tr = dict[cat.id];
    if (!tr) return cat;
    return {
      ...cat,
      title: tr.title,
      skills: tr.skills ?? cat.skills,
    };
  });
}

export function getLocalizedFeaturedWork(
  items: FeaturedWorkItem[],
  language: SupportedLanguage
): FeaturedWorkItem[] {
  if (language === 'en') return items;
  const dict = FEATURED_WORK_TRANSLATIONS[language];
  if (!dict) return items;
  return items.map((item) => {
    const tr = dict[item.id];
    if (!tr) return item;
    return {
      ...item,
      title: tr.title,
      period: tr.period ?? item.period,
      description: tr.description,
      metrics: tr.metrics,
    };
  });
}

export function getLocalizedEventCategory(category: EventCategory, language: SupportedLanguage): string {
  if (language === 'en') return category;
  return EVENT_CATEGORY_TRANSLATIONS[language]?.[category] ?? category;
}

export function getLocalizedEvent(event: EventItem, language: SupportedLanguage): EventItem {
  if (language === 'en') return event;
  const tr = EVENT_TRANSLATIONS[language]?.[event.id];
  if (!tr) return event;
  return {
    ...event,
    title: tr.title,
    location: tr.location,
    summary: tr.summary,
    description: tr.description,
    videos: event.videos?.map((vid, idx) => ({
      ...vid,
      title: tr.videoTitles?.[idx] ?? vid.title,
    })),
  };
}
