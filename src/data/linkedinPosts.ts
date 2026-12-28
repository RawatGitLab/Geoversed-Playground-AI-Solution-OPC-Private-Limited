export const LINKEDIN_COMPANY_ID = '146654686';
export const LINKEDIN_COMPANY_URL = `https://www.linkedin.com/company/${LINKEDIN_COMPANY_ID}/`;

export interface LinkedInPost {
  id: string;
  /** Public LinkedIn post URL (e.g. https://www.linkedin.com/feed/update/urn:li:...) */
  url: string;
  /** Official LinkedIn iframe embed URL (https://www.linkedin.com/embed/feed/update/urn:li:...) */
  embedUrl?: string;
  /** Author/company display name shown on the card */
  authorName?: string;
  /** Optional follower count text from the official page */
  followersLabel?: string;
  /** Short timestamp label (e.g. '2mo', 'Oct 2026') */
  publishedLabel?: string;
  edited?: boolean;
  /** Optional bold lead headline line inside the post text */
  headline?: string;
  /** Post body text */
  text?: string;
  /** Optional post preview image URL */
  imageUrl?: string;
  /** Optional document/carousel overlay title */
  documentTitle?: string;
  /** Optional document page count for multi-slide previews */
  documentPages?: number;
  /** Optional authentic reaction count */
  reactionsCount?: number;
  /** Optional authentic comment count */
  commentsCount?: number;
}

/**
 * Official embedded posts from GEOVERSED's LinkedIn company page (displayed last to first).
 */
export const LINKEDIN_POSTS: LinkedInPost[] = [
  {
    id: 'urn-li-ugcPost-7535768656786571264',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7535768656786571264/',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7535768656786571264?collapsed=1',
  },
  {
    id: 'urn-li-share-7541204706703065089',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7541204706703065089/',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7541204706703065089?collapsed=1',
  },
  {
    id: 'urn-li-ugcPost-7538543457389150208',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7538543457389150208/',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7538543457389150208?collapsed=1',
  },
  {
    id: 'urn-li-ugcPost-7537186788457529344',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7537186788457529344/',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7537186788457529344?collapsed=1',
  },
  {
    id: 'urn-li-ugcPost-7536454674019934208',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7536454674019934208/',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7536454674019934208?collapsed=1',
  },
  {
    id: 'urn-li-share-7534621512176279552',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7534621512176279552/',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7534621512176279552?collapsed=1',
  },
];
