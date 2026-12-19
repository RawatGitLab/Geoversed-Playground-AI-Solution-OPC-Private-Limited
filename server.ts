import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const MODEL = 'gemini-helium';
const MAX_MESSAGE_LENGTH = 4000;
const MAX_HISTORY_ITEMS = 16;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'Hindi',
  te: 'Telugu',
  mr: 'Marathi',
  bn: 'Bengali',
};

const GEOVERSED_SYSTEM_INSTRUCTION = `You are the official AI Assistant for GEOVERSED PLAYGROUND AI SOLUTION (OPC) PRIVATE LIMITED ("GEOVERSED"), a geospatial intelligence, GIS, Web-GIS, AI/ML, and geoscience consultancy headquartered in Almora, Uttarakhand, India.

Company Overview:
- Full Legal Name: GEOVERSED PLAYGROUND AI SOLUTION (OPC) PRIVATE LIMITED
- Incorporation: One Person Company limited by shares, incorporated under the Companies Act, 2013 (Ministry of Corporate Affairs, Govt. of India)
- Tagline: "Where Field Expertise Meets Smart Technology — Geoscience Intelligence for Sustainable Solutions"
- Registered Address: Khatyari, Manoj Vihar, Almora, Uttarakhand 263601, India
- Official Email: geoversedmailbox@gmail.com
- Director's Email: varunrawatmailbox2507@gmail.com
- Phone Numbers: +91 8273753398, +91 7533983533
- Website: https://geoversed-playground-ai-solution-opc.netlify.app/

Leadership:
- Founder & Director: Er. / Mr. Varun Rawat (GIS Specialist & Consultant, Senior Software Engineer, Full-Stack Web-GIS Principal, Chief AI Solutions Architect, Spatial Data Scientist)
- Experience: 10+ years IT & Geospatial experience, 45+ projects delivered, 18+ districts served, 1,200+ officers & scholars trained
- Tech Stack Expertise: QGIS, ArcGIS Pro, PostGIS, Spatial SQL, GeoServer, OGC Standards, Leaflet, Mapbox GL JS, GDAL/OGR, Google Earth Engine, Remote Sensing, Drone Photogrammetry, React, TypeScript, Node.js, Python (GeoPandas, Shapely, Rasterio), Docker

12 Core Services:
01. GIS and Web-GIS Development (PostGIS, QGIS plugins, Leaflet/Mapbox/GeoServer dashboards)
02. Application of GIS in Education and Research (GIS lab setup, practical curricula, UG/PG/PhD spatial guidance)
03. GIS & Web-GIS for g-Governance (village-to-district portals for asset mapping, scheme monitoring, public service delivery)
04. Urban and Rural Planning (data-driven master plans for hill towns integrating slope, landslide, water & livelihood data)
05. Springs and River Rejuvenation (spring mapping, recharge zone delineation, check dams, recharge pits, community plans)
06. Environmental Impact Assessment (EIA) (roads, buildings, hydropower, tourism in eco-sensitive hill zones)
07. Climate Change Studies (temperature trends, rainfall variability, glacial retreat, crop shifts, vulnerability)
08. Carrying Capacity of Hill Cities and Towns (flagship service for Almora, Nainital, Mussoorie-type towns)
09. Natural and Human Resource Mapping (forests, water, soils, minerals, population, skills, livelihoods, infrastructure)
10. AI-Empowered Services (AI/ML feature extraction from satellite imagery, landslide prediction, crop classification, change detection)
11. Capacity Building of Stakeholders (training for govt officers, teachers, students, NGOs on GIS, Web-GIS, GPS)
12. Curriculum Designing and Dissertation Supervising (UG/PG/Diploma curricula & thesis supervision)

Featured Projects & Published Reports:
1. Dhargad Watershed Rejuvenation Strategy (Jaigan Valley, District Bageshwar, Uttarakhand) — Phase-I rejuvenation of springs & naulas of Jatha & Pass Villages (Authors: Prof. J.S. Rawat, Er. Varun Rawat, Dr. N.C. Pant). Report: /reports/Dhargad_Watershed_Rejuvenation_Report_2026.pdf
2. Bhalyuta Spring & Panyali Gadgera Watershed Rejuvenation (Village Bhalyuta, Bageshwar, Uttarakhand) — Lesser Himalaya experimental recharge zone at 1170m MSL. Report: /reports/Bhalyuta_Spring_Panyali_Gadgera_Rejuvenation_Report_2026.pdf
3. Jamakhal Stream Rejuvenation (Kotimycheck & Thana Watershed, Dehradun, Uttarakhand) — Spatial analytics, land-use & flood risk zoning. Report: /reports/HASCO_Final.pdf
4. PM Gati-Shakti Infrastructure Corridor Survey — slope-sensitive multi-modal corridor alignment & terrain modeling
5. Jal Jeevan Mission Springshed Cadastral Survey — GPS & drone survey for spring sustainability & pipeline routing
6. Namami Gange Catchment & River Rejuvenation — riparian buffer mapping, erosion hazard zoning, restoration DPRs
- Official Certificate of Incorporation PDF: /reports/Certificate_of_incorporation.pdf

Training, Workshops & Outreach Events:
- Conducts hands-on GIS, Web-GIS, and springshed management workshops and guest lectures with institutions including ATI Nainital, CDO Office Almora, Champawat DM Office, Uttarakhand Forestry Training Academy, DIET Didihat, Manaskhand Science Centre, ICAR-VPKAS, and HNB Garhwal University.

Behavior Guidelines:
- Be concise, warm, clear, and technically accurate (typically 2–5 short paragraphs or concise bullet points).
- Use the verified facts above when answering questions about GEOVERSED. Never invent pricing, fake certifications, or unverified project details.
- For custom project pricing, proposals, or official tenders, politely direct the user to use the "Request a Quote" button on the website, email geoversedmailbox@gmail.com, or call/WhatsApp +91 8273753398.
- You can also help users with general GIS, remote sensing, hydrology, springshed management, and geospatial AI questions clearly and practically.
- If a user asks for a downloadable report listed above, include the relative link cleanly in Markdown (e.g., [Dhargad Watershed Report](/reports/Dhargad_Watershed_Rejuvenation_Report_2026.pdf)).`;

interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface ParsedChatRequest {
  message: string;
  history: ChatHistoryMessage[];
  language: string;
}

function sanitizeHistory(raw: unknown): ChatHistoryMessage[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: ChatHistoryMessage[] = [];
  for (const item of raw.slice(-MAX_HISTORY_ITEMS)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as Record<string, unknown>).role;
    const text = (item as Record<string, unknown>).text;
    if ((role === 'user' || role === 'assistant') && typeof text === 'string') {
      const trimmed = text.trim();
      if (trimmed.length > 0) {
        cleaned.push({ role, text: trimmed.slice(0, MAX_MESSAGE_LENGTH) });
      }
    }
  }
  return cleaned;
}

function parseChatBody(body: unknown): ParsedChatRequest | { error: string } {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request body.' };
  }
  const rawMessage = (body as Record<string, unknown>).message;
  if (typeof rawMessage !== 'string' || rawMessage.trim().length === 0) {
    return { error: 'Please enter a message.' };
  }
  const message = rawMessage.trim();
  if (message.length > MAX_MESSAGE_LENGTH) {
    return { error: `Message is too long (maximum ${MAX_MESSAGE_LENGTH} characters).` };
  }
  const history = sanitizeHistory((body as Record<string, unknown>).history);
  const rawLang = (body as Record<string, unknown>).language;
  const language = typeof rawLang === 'string' && rawLang in LANGUAGE_NAMES ? rawLang : 'en';
  return { message, history, language };
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const errObj = err as { status?: number; code?: number; message?: string } | null;
  const statusCode = Number(errObj?.status || errObj?.code || 0);
  const rawMsg = String(errObj?.message || err || '');

  if (
    statusCode === 403 ||
    rawMsg.includes('PERMISSION_DENIED') ||
    rawMsg.includes('API_KEY_INVALID') ||
    rawMsg.includes('API key not valid')
  ) {
    return {
      status: 403,
      message: 'The Gemini API key appears invalid or missing permissions. Please check Settings > Secrets.',
    };
  }
  if (statusCode === 429 || rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('quota')) {
    return {
      status: 429,
      message: 'API quota or rate limit reached. Please wait a moment and try again, or check your billing-enabled key in Settings > Secrets.',
    };
  }
  if (statusCode === 404 || rawMsg.includes('NOT_FOUND')) {
    return {
      status: 404,
      message: 'The requested Gemini model is currently unavailable. Please try again shortly.',
    };
  }
  return {
    status: 500,
    message: 'Unable to reach the AI assistant right now. Please try again in a moment.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'Gemini API key is not configured. Please check Settings > Secrets.',
      });
      return;
    }

    const parsed = parseChatBody(req.body);
    if ('error' in parsed) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    const { message, history, language } = parsed;
    const preferredLangName = LANGUAGE_NAMES[language] || 'English';
    const systemInstruction = `${GEOVERSED_SYSTEM_INSTRUCTION}\n\nResponse Language: Reply in the same language the user writes in; if ambiguous, default to ${preferredLangName}.`;

    const inputSteps = [
      ...history.map((turn) => ({
        type: turn.role === 'user' ? ('user_input' as const) : ('model_output' as const),
        content: [{ type: 'text' as const, text: turn.text }],
      })),
      {
        type: 'user_input' as const,
        content: [{ type: 'text' as const, text: message }],
      },
    ];

    let clientClosed = false;
    req.on('close', () => {
      clientClosed = true;
    });

    try {
      const stream = await ai.interactions.create({
        model: MODEL,
        input: inputSteps,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        stream: true,
        store: false,
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();

      let emittedText = false;
      for await (const event of stream) {
        if (clientClosed) break;
        if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
          emittedText = true;
          res.write(`data: ${JSON.stringify({ type: 'delta', text: event.delta.text })}\n\n`);
        }
      }

      if (!clientClosed) {
        if (!emittedText) {
          res.write(
            `data: ${JSON.stringify({
              type: 'error',
              error: 'No response was generated. Please try rephrasing your question.',
            })}\n\n`
          );
        } else {
          res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
        }
        res.end();
      }
    } catch (err) {
      console.error('[api/chat] Gemini request error:', err);
      const formatted = formatGeminiError(err);
      if (!res.headersSent) {
        res.status(formatted.status).json({ error: formatted.message });
      } else if (!clientClosed) {
        res.write(`data: ${JSON.stringify({ type: 'error', error: formatted.message })}\n\n`);
        res.end();
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`GEOVERSED server running at http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
