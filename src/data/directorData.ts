import {
  DirectorProfile,
  DirectorStat,
  SkillCategory,
  TimelineEntry,
  FeaturedWorkItem,
  CertificationItem,
} from '../types';
import uttarakhandGeoportalImg from '../assets/Projects/Uttarakhand-Geoportal.png';
import almoraGisImg from '../assets/Projects/Almora.png';
import springNaulaImg from '../assets/Projects/springnaula.png';
import geoFieldDataCollectorImg from '../assets/Projects/GeoFieldDataCollector.png';
import bageshwarGisImg from '../assets/Projects/BageshwarGISPortal.png';
import nainitalGisImg from '../assets/Projects/NainitalGISPortal.png';
import dehradunGisImg from '../assets/Projects/DehradunGISPortal.png';
import upperKosiWatershedImg from '../assets/Projects/Upperkosiwatershed.png';

export const DIRECTOR_PROFILE: DirectorProfile = {
  name: 'Mr. Varun Rawat',
  designation: 'CEO and Director',
  company: 'GEOVERSED PLAYGROUND AI SOLUTION (OPC) PRIVATE LIMITED',
  roles: [
    'GIS Specialist and Consultant',
    'Senior Software Engineer',
    'Full-Stack Web-GIS Principal',
    'Chief AI Solutions Architect',
    'Spatial Data Scientist and Engineer',
  ],
  bio: [
    'Geoversed Playground AI Solution (OPC) Pvt. Ltd., headquartered in Almora, Uttarakhand, is led by its CEO & Director, Mr. Varun Rawat, a Chief Geospatial Solutions Architect, Chief Strategist, Principal Technologist, Head of Geospatial Engineering and Visionary Technical Founder dedicated to transforming business, governance and ecological planning through spatial intelligence. Under his leadership, the company builds high-performance SAAS-based digital solutions for B2B, B2C, and B2G clients, hydrological modelling systems, and AI-assisted geospatial frameworks that turn location data into decisions.',
    'With extensive field and technical experience across the fragile Himalayan terrain, Mr. Rawat has spearheaded vital initiatives including springshed mapping, town carrying-capacity evaluations, and disaster mitigation, digital dashboards and web portals for state departments, municipal bodies, and academic research institutions.',
    'As CEO & Director, Mr. Rawat holds core responsibility for the company’s vision and strategy, business growth across B2B, B2C, and B2G segments, and oversight of product and technology delivery. He ensures governance, statutory and financial compliance, and accountability for quality and timelines, represents Geoversed before government departments, academic institutions, and industry partners, and leads team mentoring, GIS training, and capacity-building initiatives that strengthen the region’s geospatial ecosystem.',
  ],
  location: 'Almora, Uttarakhand, India',
  avatarUrl: 'src/assets/My Photo/my.jpeg',
  avatarFallbackInitials: 'VR',
  cvUrl: '/assets/director/CV.pdf',
  email: 'varunrawatmailbox2507@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/vr2507/',
  githubUrl: 'https://github.com/RawatGitLab',
};

export const DIRECTOR_STATS: DirectorStat[] = [
  {
    id: 'exp',
    label: 'Years of IT Experience',
    value: 10,
    suffix: '+',
    description: 'In Geospatial Engineering & Full-Stack Development',
  },
  {
    id: 'projects',
    label: 'Projects Delivered',
    value: 45,
    suffix: '+',
    description: 'Across GIS, EIA, Water & GovTech domains',
  },
  {
    id: 'districts',
    label: 'Districts Served',
    value: 18,
    suffix: '+',
    description: 'Himalayan municipalities & administrative regions',
  },
  {
    id: 'trained',
    label: 'Officers & Scholars Trained',
    value: 1200,
    suffix: '+',
    description: 'Through hands-on GIS & Web-GIS workshops',
  },
];

export const DIRECTOR_SKILLS: SkillCategory[] = [
  {
    id: 'gis',
    title: 'GIS & Geospatial',
    iconName: 'Map',
    skills: [
      'QGIS & ArcGIS Pro',
      'PostGIS & Spatial SQL',
      'GeoServer & OGC Standards',
      'Leaflet & Mapbox GL JS',
      'GDAL / OGR / Proj',
      'Google Earth Engine',
      'Remote Sensing & Drone Photogrammetry',
      'Hydrological & Slope Modeling',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    iconName: 'Layout',
    skills: [
      'React 19 & Next.js',
      'TypeScript (Strict)',
      'Tailwind CSS v4',
      'Motion (Framer Motion)',
      'Vite & Modern Bundlers',
      'Interactive Web Mapping',
      'HTML5 Canvas & SVG Visualizations',
      'Accessible & Responsive UI/UX',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Spatial Data',
    iconName: 'Database',
    skills: [
      'Node.js & Express',
      'Python (GeoPandas, Shapely, Rasterio)',
      'PostgreSQL & PostGIS Tuning',
      'REST & GeoJSON API Architecture',
      'Docker & Containerization',
      'Linux Server Administration',
      'Database Optimization & Spatial Indexing',
      'ETL Data Pipelines',
    ],
  },
  {
    id: 'cloud-ai',
    title: 'AI & Cloud Infrastructure',
    iconName: 'Sparkles',
    skills: [
      'Generative AI Integration',
      'Google Gemini API & Function Calling',
      'Spatial Machine Learning Basics',
      'Netlify & Vercel Edge Deployments',
      'Cloud Object Storage (S3 / GCP)',
      'Git, GitHub Actions & CI/CD',
      'Vector Data Embeddings',
      'Performance Auditing & Security',
    ],
  },
];


export const DIRECTOR_FEATURED_WORK: FeaturedWorkItem[] = [
  {
    id: 'Uttarakhand-GIS-Viewer',
    title: 'Uttarakhand GIS Portal',
    category: '',
    image: uttarakhandGeoportalImg,
    verified: true,
    tags: [
    ],
    description: 'Statewide Web-GIS portal unifying 13 district portals and 2011 Census choropleth maps for comparative planning across Uttarakhand.',
    demoUrl: 'https://uttarakhand-geo-portal.onrender.com/', 
    githubUrl:  'https://github.com/RawatGitLab/Uttarakhand-Geo-Portal',
    linkUrl: 'https://uttarakhand-geo-portal.onrender.com/',
    metrics: '13 Districts Covered',
    details: {
      overview: 'Uttarakhand Geoportal is a live, real-time Geographic Information System (GIS) visualization platform built specifically for district planners and administrators of all 13 Districts of Uttarakhand India',
      keyFeatures: [
        'Engineered a unified geospatial dashboard consolidating 13 independently-hosted district GIS applications and 2011 Census datasets, reducing multi-platform navigation efforts by 80%.',
        'Implemented interactive choropleth mapping and district boundary visualizations using Leaflet, improving comparative spatial data analysis for population, area, and literacy metrics.',
        'Developed 4+ core functional modules (Interactive Mapping, District Directory, Comparative Report Builder, and Live GIS Embed) with CSV/PDF export capabilities and light/dark theme support.'
      ],
      technicalArchitecture: [
        'Implemented GeoJSON data on open Leaflet canvas layouts.',
        'Secured portal client views with Github- Actions user groups privileges.'
      ],
      roleAndImpact: 'Architected and deployed an integrated GIS web platform that modernized public service delivery, boosting operational efficiency in spatial data handling and citizen engagement by 20%.'
    }
  },
  {
    image: almoraGisImg,
    id: 'Almora-GIS-Viewer',
    title: 'District Almora UK GIS Portal',
    category: '',
    
    period: 'Apr 26 – July 26',
    verified: true,
    tags: [
    ],
    description: 'District Almora · 50+ layers across 7 modules (admin, health, education, police, rivers, municipal bodies) for Kumaon hill planning.',
    demoUrl: 'https://district-almora.onrender.com/',
    githubUrl: 'https://github.com/RawatGitLab/District-Almora/',
    linkUrl: 'https://district-almora.onrender.com/',
    metrics: '50+ Spatial Layers',
    details: {
      overview: 'District Almora is a live, real-time Geographic Information System (GIS) visualization platform built specifically for district planners and administrators of Almora, Uttarakhand India',
      keyFeatures: [
        'Assembled a centralized catalog processing 50+ national spatial layers, slashing cross-agency lookup efforts by 20%.',
        'Standardized spatial records profiles metadata, raising map coordinate query speeds by 25%.',
        'Built 7+ distinct target modules (Administrative, Education, Health, Police, River, Nagar Nigam, Municipality).'
      ],
      technicalArchitecture: [
        'Implemented GeoJSON data on open Leaflet canvas layouts.',
        'Secured portal client views with Github- Actions user groups privileges.'
      ],
      roleAndImpact: 'Architected and deployed an integrated GIS web platform that modernized public service delivery, boosting operational efficiency in spatial data handling and citizen engagement by 20%.'
    }
  },
  {
    id: 'springshed',
    title: 'Hydrological Assessment & Springshed Management',
    category: '',
    image: springNaulaImg,
    period: 'Sep 25 – Apr 26',
    verified: true,
    tags: [
    ],
    description: 'A web-based digital archive and spatial dashboard mapping traditional water sources across 7 Gram Panchayats.',
    demoUrl: 'https://spring-naula-rejuvenation.netlify.app/',
    githubUrl: 'https://github.com/RawatGitLab/Integrated_Hydrological_and_Geomorphological_Assessment_and_Springshed_Management',
    linkUrl: 'https://spring-naula-rejuvenation.netlify.app/',
    metrics: '12 Traditional Springs Mapped',
    details: {
      overview: 'Conducted geo-spatial assessment of seasonal traditional water sources or springsheds to record, manage, and model discharge fluctuations in Himalayan communities.',
      keyFeatures: [
        'Mapped and surveyed 12 traditional water sources (springs/naulas) compiling precise GPS, elevation, and flow discharge data.',
        'Tracked discharge thresholds ranging from 0.0167 to 0.455 L/s, helping pinpoint low-yield vs persistent reservoirs.',
        'Maintained full photos and detailed geological metadata profiles for each localized water source.'
      ],
      technicalArchitecture: [
        'Coded interactive front-end visual mapping components in React paired with Tailwind grids.',
        'Integrated Leaflet map layouts with custom popup overlays showing seasonal flow attributes.'
      ],
      roleAndImpact: 'Framer & GIS Lead. Partnered directly with National Geo-Spatial Chair Dr. J.S. Rawat, Aman NGO, and local Gram Panchayats to provide authoritative data supporting spring rejuvenation strategies.'
    }
  },
  {
    id: 'datacollector',
    title: 'Geo-Field Data Acquisition',
    category: '',
    image: geoFieldDataCollectorImg,
    period: 'Feb 26 – Aug 26',
    verified: true,
    tags: [
    ],
    description: 'A professional, offline-capable GIS field survey application for surveyors, environmental scientists, and GIS analysts.',
    demoUrl: 'https://geo-field-data-collector-gps-mobile.vercel.app/',
    githubUrl: 'https://github.com/RawatGitLab/GeoField-Data-Collector---GPS-Mobile-GIS',
    linkUrl: 'https://geo-field-data-collector-gps-mobile.vercel.app/',
    metrics: 'Offline GPS & Shapefile Export',
    details: {
      overview: 'GeoField GIS turns any smartphone into a lightweight mobile GIS field-survey tool. Field surveyors can capture 📍 Points, 〰️ Lines, and ⬡ Polygons directly from GPS, attach attributes and photos 📸, and export professional, QGIS-ready spatial datasets — even when the signal drops in the field. 🏔️ Built for real fieldwork across terrain like Uttarakhand Himalayan districts — springs, water sources, footpaths, forest boundaries, and land parcels — where connectivity is never guaranteed and coordinate accuracy always matters.',
      keyFeatures: [
        '📝 Dynamic per-geometry attribute forms (custom fields: text, number, dropdown, date, boolean',
        '📷 In-app photo capture & attachment per feature, with external storage + URL reference in MongoDB',
        '📤 Geometry-specific Shapefile exports (points.zip, lines.zip, polygons.zip) bundled in one download'
      ],
      technicalArchitecture: [
        'Coded interactive front-end visual mapping components in React paired with Tailwind grids.',
        'Integrated Leaflet map layouts with custom popup overlays showing seasonal flow attributes.'
      ],
      roleAndImpact: 'lightweight mobile GIS field-survey tool for Field surveyors, Researchers and Data collectors'
    }
  },
  {
    id: 'Bageshwar-GIS-Viewer',
    title: 'District Bageshwar UK GIS Portal',
    category: '',
    image: bageshwarGisImg,
    period: 'Jan 26 – Mar 26',
    verified: true,
    tags: [
    ],
    description: 'District Bageshwar · 50+ administrative, river, health, and civic layers supporting springshed and watershed planning.',
    demoUrl: 'https://district-bageshwar.onrender.com/',
    githubUrl: 'https://github.com/RawatGitLab/District-Bageshwar',
    linkUrl: 'https://district-bageshwar.onrender.com/',
    metrics: '50+ Spatial Layers',
    details: {
      overview: 'District Bageshwar is a live, real-time Geographic Information System (GIS) visualization platform built specifically for district planners and administrators of Bageshwar, Uttarakhand India',
      keyFeatures: [
        'Assembled a centralized catalog processing 50+ national spatial layers, slashing cross-agency lookup efforts by 20%.',
        'Standardized spatial records profiles metadata, raising map coordinate query speeds by 25%.',
        'Built 7+ distinct target modules (Administrative, Education, Health, Police, River, Nagar Nigam, Municipality).'
      ],
      technicalArchitecture: [
        'Implemented GeoJSON data on open Leaflet canvas layouts.',
        'Secured portal client views with Github- Actions user groups privileges.'
      ],
      roleAndImpact: 'Architected and deployed an integrated GIS web platform that modernized public service delivery, boosting operational efficiency in spatial data handling and citizen engagement by 20%.'
    }
  },
  {
    id: 'Nainital-GIS-Viewer',
    title: 'District Nainital UK GIS Portal',
    category: '',
    image: nainitalGisImg,
    period: 'Apr 26 – June 26',
    verified: true,
    tags: [
    ],
    description: 'District Nainital · 50+ spatial layers covering lakes, terrain, roads, and public facilities for hill-town governance.',
    demoUrl: 'https://district-nainital.onrender.com/',
    githubUrl: 'https://github.com/RawatGitLab/District-Nainital',
    linkUrl: 'https://district-nainital.onrender.com/',
    metrics: '50+ Spatial Layers',
    details: {
      overview: 'District Nainital is a live, real-time Geographic Information System (GIS) visualization platform built specifically for district planners and administrators of Nainital, Uttarakhand India',
      keyFeatures: [
        'Assembled a centralized catalog processing 50+ national spatial layers, slashing cross-agency lookup efforts by 20%.',
        'Standardized spatial records profiles metadata, raising map coordinate query speeds by 25%.',
        'Built 7+ distinct target modules (Administrative, Education, Health, Police, River, Nagar Nigam, Municipality).'
      ],
      technicalArchitecture: [
        'Implemented GeoJSON data on open Leaflet canvas layouts.',
        'Secured portal client views with Github- Actions user groups privileges.'
      ],
      roleAndImpact: 'Architected and deployed an integrated GIS web platform that modernized public service delivery, boosting operational efficiency in spatial data handling and citizen engagement by 20%.'
    }
  },
  {
    id: 'Dehradun-GIS-Viewer',
    title: 'District Dehradun UK GIS Portal',
    category: '',
    image: dehradunGisImg,
    period: 'June 26 – Aug 26',
    verified: true,
    tags: [
    ],
    description: 'District Dehradun · 50+ urban, Nagar Nigam, drainage, and civic layers built for valley & foothill administration.',
    demoUrl: 'https://district-dehradun.onrender.com/',
    githubUrl: 'https://github.com/RawatGitLab/District-Dehradun',
    linkUrl: 'https://district-dehradun.onrender.com/',
    metrics: '50+ Spatial Layers',
    details: {
      overview: 'District Dehradun is a live, real-time Geographic Information System (GIS) visualization platform built specifically for district planners and administrators of Dehradun, Uttarakhand India',
      keyFeatures: [
        'Assembled a centralized catalog processing 50+ national spatial layers, slashing cross-agency lookup efforts by 20%.',
        'Standardized spatial records profiles metadata, raising map coordinate query speeds by 25%.',
        'Built 7+ distinct target modules (Administrative, Education, Health, Police, River, Nagar Nigam, Municipality).'
      ],
      technicalArchitecture: [
        'Implemented GeoJSON data on open Leaflet canvas layouts.',
        'Secured portal client views with Github- Actions user groups privileges.'
      ],
      roleAndImpact: 'Architected and deployed an integrated GIS web platform that modernized public service delivery, boosting operational efficiency in spatial data handling and citizen engagement by 20%.'
    }
  },
  {
    id: 'UpperKosi-GIS-Viewer',
    title: 'Upper Kosi Watershed',
    category: '',
    image: upperKosiWatershedImg,
    period: 'Aug 26 – Oct 26',
    verified: true,
    tags: [
    ],
    description: 'Upper Kosi Watershed · Live MongoDB & Bhuvan-proxied layers for watersheds, streams, tehsils, and village boundaries.',
    demoUrl: 'https://upper-kosi-watershed-geoportal.onrender.com/',
    githubUrl: 'https://github.com/RawatGitLab/Kosi-Watershed-Geoportal',
    linkUrl: 'https://upper-kosi-watershed-geoportal.onrender.com/',
    metrics: 'Watershed Web-GIS',
    details: {
      overview: 'The Kosi Watershed Geoportal is a full-stack Geographic Information System (GIS) web application built to fetch, explore, and visualize the geography of the Upper Kosi Watershed in Uttarakhand, India 🇮🇳. It brings together watershed boundaries, river streams, tehsils, and villages into a single, fast, interactive mapping experience — powered by a live MongoDB Atlas geospatial backend.',
      keyFeatures: [
        '🗺️ Interactive Leaflet Map — pan, zoom, and explore GIS layers rendered directly from live MongoDB data',
        '🧩 Dynamic Layer Manager — toggle visibility, adjust opacity, and recolor each layer (watersheds, rivers, tehsils, villages) on the fly',
        '📊 Attribute Table Explorer — searchable, paginated table view of feature attributes for every layer',
        '🔍 Live Search & Filter — instantly search feature attributes within any active layer',
        '📏 Measurement Tools — draw-to-measure distance and area directly on the map (Haversine distance + Shoelace polygon area)',
        '🎯 Zoom-to-Layer / Zoom-to-Feature — instantly fly to any layer bounds or a selected feature',
        '🌓 Light & Dark Theme — fully themeable UI with persisted user preference',
        '🛰️ Multiple Basemaps — switch between OpenStreetMap, light, and dark cartographic basemaps',
        '🇮🇳 Bhuvan (ISRO) Tile Proxy — server-side proxy for India Bhuvan vector tiles with automatic OSM fallback if the tile server is unreachable',
        '📐 Dual Coordinate Reprojection — on-the-fly conversion from UTM Zone 44N and a custom India Lambert Conformal Conic projection to WGS84, so raw shapefile-sourced coordinates render correctly',
        '⚡ Gzip-Compressed Feature Streaming — server caches and compresses GeoJSON feature payloads for fast, bandwidth-friendly loading',
        '🔐 Login-Gated Access — simple credential-based authentication to access the portal',
        '📱 Responsive UI — collapsible sidebar and attribute panel for both desktop and mobile use'
      ],
      technicalArchitecture: [
        'Implemented GeoJSON data on open Leaflet canvas layouts.',
        'Secured portal client views with Github- Actions user groups privileges.'
      ],
      roleAndImpact: 'Architected and deployed an integrated GIS web platform that modernized public service delivery, boosting operational efficiency in spatial data handling and citizen engagement by 20%.'
    }
  }
];

/**
 * Exactly 10 Certifications
 * Row 1 = Certifications 1-5 (Scrolls RIGHT -> LEFT)
 * Row 2 = Certifications 6-10 (Scrolls LEFT -> RIGHT)
 */
export const DIRECTOR_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'GIS Fundamentals',
    issuer: 'Esri',
    year: '2020',
    image: '/assets/director/certifications/esri-gis-fundamentals.jpg',
    credentialUrl: 'https://www.esri.com/training/',
    credentialId: 'ESRI-GIS-2020-VR49',
    skillsValidated: ['ArcGIS Pro', 'Spatial Analysis', 'Coordinate Systems', 'Cartography'],
    description: 'Foundational certification covering spatial analysis concepts, projection systems, geodatabase management, and cartographic layout design in ArcGIS Pro.',
  },
  {
    id: 'cert-2',
    title: 'Advanced Web GIS Development',
    issuer: 'UC Davis / Coursera',
    year: '2021',
    image: '/assets/director/certifications/ucdavis-webgis.jpg',
    credentialUrl: 'https://www.coursera.org/',
    credentialId: 'UCD-WGIS-8841-VR',
    skillsValidated: ['Web-GIS', 'GeoServer', 'OpenLayers', 'Leaflet', 'OGC WMS/WFS'],
    description: 'Comprehensive program covering client-server GIS architectures, OGC web mapping protocols (WMS, WFS, WCS), and custom browser GIS interfaces.',
  },
  {
    id: 'cert-3',
    title: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    year: '2021',
    image: '/assets/director/certifications/fcc-javascript.jpg',
    credentialUrl: 'https://www.freecodecamp.org/certification/varunrawat/javascript-algorithms-and-data-structures',
    credentialId: 'FCC-JS-ALGO-7193',
    skillsValidated: ['ES6+ JavaScript', 'Algorithms', 'Data Structures', 'OOP', 'Functional Programming'],
    description: 'Demonstrated mastery over core JavaScript algorithms, memory models, object-oriented principles, and complex spatial mathematical calculations.',
  },
  {
    id: 'cert-4',
    title: 'React - The Complete Guide',
    issuer: 'Academind / Udemy',
    year: '2022',
    image: '/assets/director/certifications/react-complete-guide.jpg',
    credentialUrl: 'https://www.udemy.com/certificate/UC-react-complete-guide-vr/',
    credentialId: 'UDEMY-REACT-2022-817',
    skillsValidated: ['React 18/19', 'Hooks', 'Context API', 'Performance Optimization', 'SPA Routing'],
    description: 'Advanced frontend engineering certification demonstrating mastery of state management, custom hooks, component lifecycles, and high-performance Web-GIS rendering.',
  },
  {
    id: 'cert-5',
    title: 'TypeScript Professional Certificate',
    issuer: 'OpenJS Foundation / Microsoft',
    year: '2022',
    image: '/assets/director/certifications/typescript-professional.jpg',
    credentialUrl: 'https://openjsf.org/certification/',
    credentialId: 'TS-PROF-2022-VR62',
    skillsValidated: ['TypeScript', 'Generics', 'Type Narrowing', 'Type-Safe Architecture', 'AST'],
    description: 'Professional validation of enterprise TypeScript, strict typing patterns, complex generic abstractions, and robust backend/frontend API contracts.',
  },
  {
    id: 'cert-6',
    title: 'PostGIS & Spatial Databases',
    issuer: 'FOSS4G Academy / Crunch Data',
    year: '2023',
    image: '/assets/director/certifications/postgis-spatial-db.jpg',
    credentialUrl: 'https://www.crunchydata.com/',
    credentialId: 'PGIS-ADV-2023-VR99',
    skillsValidated: ['PostGIS', 'Spatial SQL', 'R-Tree Indexing', 'Geometry Processing', 'ST_Functions'],
    description: 'Deep dive into spatial relational databases, geometry/geography types, spatial joins, indexing (GIST, SP-GIST), and query optimization on million-record datasets.',
  },
  {
    id: 'cert-7',
    title: 'Remote Sensing & Satellite Image Analysis',
    issuer: 'ISRO / IIRS Outreach',
    year: '2023',
    image: '/assets/director/certifications/isro-iirs-remote-sensing.jpg',
    credentialUrl: 'https://www.iirs.gov.in/',
    credentialId: 'IIRS-EDUSAT-2023-4412',
    skillsValidated: ['Multispectral RS', 'SAR & InSAR', 'Thermal Infrared', 'Supervised Classification', 'DEM Extraction'],
    description: 'Prestigious national training on optical and microwave remote sensing, multispectral classification, NDVI/NDWI vegetation indices, and terrain elevation modeling.',
  },
  {
    id: 'cert-8',
    title: 'Generative AI & Prompt Engineering',
    issuer: 'Google Cloud',
    year: '2024',
    image: '/assets/director/certifications/google-cloud-genai.jpg',
    credentialUrl: 'https://cloud.google.com/training/',
    credentialId: 'GCP-GENAI-2024-VR01',
    skillsValidated: ['Gemini API', 'Prompt Engineering', 'Function Calling', 'RAG Pipelines', 'Vector Search'],
    description: 'Advanced credential focusing on modern LLM integration, multimodal model interaction, function calling for spatial APIs, and responsible AI system architecture.',
  },
  {
    id: 'cert-9',
    title: 'Cloud Fundamentals',
    issuer: 'Amazon Web Services (AWS)',
    year: '2024',
    image: '/assets/director/certifications/aws-cloud-fundamentals.jpg',
    credentialUrl: 'https://aws.amazon.com/certification/',
    credentialId: 'AWS-CP-2024-VR88',
    skillsValidated: ['Cloud Architecture', 'EC2 & S3', 'Serverless Functions', 'VPC & Security', 'Cost Optimization'],
    description: 'Comprehensive cloud architecture validation covering high availability, fault tolerance, secure spatial data storage, serverless execution, and cost optimization.',
  },
  {
    id: 'cert-10',
    title: 'Leadership & Public Administration Training',
    issuer: 'National Institute of Rural Development (NIRD&PR)',
    year: '2024',
    image: '/assets/director/certifications/nird-public-admin.jpg',
    credentialUrl: 'http://www.nirdpr.org.in/',
    credentialId: 'NIRD-GOV-2024-VR11',
    skillsValidated: ['g-Governance Policy', 'Public Sector Engagement', 'Himalayan Ecology', 'Team Leadership'],
    description: 'Executive leadership certification on public administration, government scheme execution, citizen-centric service design, and policy integration in Himalayan hill regions.',
  },
];
