export interface FeatureFaqItem {
  question: string;
  answer: string;
}

export interface FeatureRelatedLink {
  label: string;
  href: string;
  category: "Industry" | "Guide";
}

export interface FeatureSeoConfig {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  softwareName: string;
  featureList: string[];
  headings: {
    capabilities: string;
    workflow: string;
    useCases: string;
    faq: string;
  };
  relatedLinks: FeatureRelatedLink[];
  faqs: FeatureFaqItem[];
}

/**
 * Server-safe single source of truth for all 5 DIHUAVA feature subpages
 * (Phase 2A P1 + Phase 2B P2).
 */
export const DIHUAVA_FEATURE_SEO: Record<string, FeatureSeoConfig> = {
  "ai-product-catalog": {
    slug: "ai-product-catalog",
    metaTitle: "AI Product Catalog Software for Kiosks | DIHUAVA",
    metaDescription:
      "Turn 9-column product CSVs, images, and MP4 demos into a voice-guided AI product catalog for retail kiosks with price grounding on DIHUAVA. Request a demo.",
    softwareName: "DIHUAVA AI Product Catalog Software",
    featureList: [
      "9-Column CSV Product Catalog Import",
      "Picture-in-Picture Show While Speaking Cards",
      "Interactive MP4 Product Demo Video Playback",
      "Voice-Driven Side-by-Side Product Comparison Trays",
      "Strict Price and Product ID Grounding Verification",
    ],
    headings: {
      capabilities: "AI Product Catalog Features & Price Grounding",
      workflow: "How the CSV-Driven AI Product Catalog Works",
      useCases: "Retail, Showroom & Service Catalog Applications",
      faq: "AI Product Catalog Software FAQs",
    },
    relatedLinks: [
      { label: "Retail & Shopping Mall AI Solutions", href: "/industries/retail", category: "Industry" },
      { label: "Healthcare & Clinic Guidance Solutions", href: "/industries/healthcare", category: "Industry" },
      { label: "Hospitality & Tourism Concierge Solutions", href: "/industries/tourism", category: "Industry" },
      { label: "Guide: What Is an AI Product Catalogue?", href: "/blog/ai-product-catalogue", category: "Guide" },
    ],
    faqs: [
      {
        question: "Do we need 3D models to use the AI Product Catalogue?",
        answer:
          "No. The catalogue uses standard high-resolution product images (.png/.jpg) and MP4 video clips attached to product CSV rows.",
      },
      {
        question: "Can the avatar quote a wrong price?",
        answer:
          "No. Our price and product ID grounding check evaluates every generated response, ensuring only verified CSV prices are spoken.",
      },
      {
        question: "How does the avatar handle product comparisons?",
        answer:
          "When a visitor asks to compare items, the kiosk displays candidate product cards side-by-side in a comparison tray.",
      },
      {
        question: "Can product demo videos play while the avatar talks?",
        answer:
          "Yes! When a visitor asks to see how a product works, the kiosk plays the item's MP4 demonstration clip on screen.",
      },
    ],
  },

  "multilingual-support": {
    slug: "multilingual-support",
    metaTitle: "Multilingual AI Avatar Software (180+ Languages) | DIHUAVA",
    metaDescription:
      "Offline multilingual AI avatar software with automatic speech recognition and synthesis in 180+ global & 7 Indian languages—no cloud API fees. Book a demo.",
    softwareName: "DIHUAVA Multilingual AI Avatar & Speech Engine",
    featureList: [
      "180+ Global Spoken Languages On-Device",
      "7 Specialized Indian Regional Language Speech Models",
      "Real-Time Automatic Spoken Language Detection",
      "Per-Persona Neural Voice Clone Accent Preservation",
      "Air-Gapped Offline Speech Recognition and Synthesis",
    ],
    headings: {
      capabilities: "Offline Multilingual Speech Recognition & Synthesis Capabilities",
      workflow: "How Automatic Language Detection & Local Speech Synthesis Work",
      useCases: "Multilingual AI Deployments Across Airports, Banks & Retail",
      faq: "Multilingual AI Avatar Software FAQs",
    },
    relatedLinks: [
      { label: "Airports, Hospitality & Tourism Solutions", href: "/industries/tourism", category: "Industry" },
      { label: "Multilingual Banking Branch Solutions", href: "/industries/banking", category: "Industry" },
      { label: "International Retail Mall Solutions", href: "/industries/retail", category: "Industry" },
      { label: "Guide: Multilingual AI in Global Business", href: "/blog/multilingual-ai", category: "Guide" },
    ],
    faqs: [
      {
        question: "Which Indian languages are supported offline?",
        answer:
          "We natively support 7 Indian languages offline: Hindi, Tamil, Telugu, Kannada, Bengali, Marathi, and Gujarati, using specialized edge models.",
      },
      {
        question: "Do cloud speech services charge per minute when using this system?",
        answer:
          "No. Core speech recognition, translation, and voice synthesis run locally on your device hardware, avoiding recurring cloud API usage charges. Software licensing, maintenance, updates, and support terms depend on the agreed commercial package.",
      },
      {
        question: "How fast does the avatar switch languages?",
        answer:
          "Language detection and switching happen instantly as soon as the visitor speaks their first sentence.",
      },
      {
        question: "Can we lock the avatar to only speak English and Arabic?",
        answer:
          "Yes. Operators can restrict allowed languages or pin a sticky default language per venue persona.",
      },
    ],
  },

  "document-intelligence": {
    slug: "document-intelligence",
    metaTitle: "On-Device Document Intelligence & Local RAG | DIHUAVA",
    metaDescription:
      "Air-gapped on-device document intelligence & local RAG for PDF, DOCX, CSV, and Markdown with cross-encoder reranking and zero cloud exposure. Book a demo.",
    softwareName: "DIHUAVA On-Device Document Intelligence & Local RAG Engine",
    featureList: [
      "100% Air-Gapped Local Vector Indexing and Search",
      "Two-Stage Cross-Encoder Passage Re-Ranking",
      "Cross-Language Document Retrieval",
      "Post-Generation Factual Grounding and Refusal Guard",
      "Multi-Format PDF, DOCX, TXT, and Markdown Support",
    ],
    headings: {
      capabilities: "Offline Enterprise RAG & Anti-Hallucination Capabilities",
      workflow: "How Local PDF, DOCX & Markdown Indexing Works On-Device",
      useCases: "Regulated Enterprise RAG Applications (Banking, Healthcare & Corporate)",
      faq: "On-Device Document Intelligence & Local RAG FAQs",
    },
    relatedLinks: [
      { label: "Banking & Financial Compliance Solutions", href: "/industries/banking", category: "Industry" },
      { label: "Healthcare & Hospital Guidance Solutions", href: "/industries/healthcare", category: "Industry" },
      { label: "Corporate Office & HR Policy Kiosks", href: "/industries/corporate", category: "Industry" },
      { label: "Guide: Why 100% Offline AI Matters for Enterprise", href: "/blog/why-100-offline-ai", category: "Guide" },
    ],
    faqs: [
      {
        question: "Do our confidential corporate PDFs get sent to external cloud servers?",
        answer:
          "No. All document parsing, vector embedding, cross-encoder re-ranking, and response generation occur 100% locally on your kiosk hardware.",
      },
      {
        question: "What happens if a visitor asks a question that isn't in our documents?",
        answer:
          "Our post-generation grounding guard detects that no source text exists and instructs the avatar to politely decline rather than inventing false answers.",
      },
      {
        question: "Can a visitor ask in Spanish if our documents are written in English?",
        answer:
          "Yes! The cross-encoder re-ranker understands cross-language semantic relationships, retrieving relevant English passages and answering fluently in Spanish.",
      },
      {
        question: "How fast is document indexing?",
        answer:
          "Document indexing typically takes 10 to 60 seconds per file, depending on document length and local GPU processing power.",
      },
    ],
  },

  "avatar-customization": {
    slug: "avatar-customization",
    metaTitle: "Custom AI Digital Human & Voice Cloning | DIHUAVA",
    metaDescription:
      "Create custom branded AI digital humans with zero-shot neural voice cloning from a 5–30s audio clip. Photoreal 60 FPS on-device rendering. Request a demo.",
    softwareName: "DIHUAVA Custom AI Digital Human & Zero-Shot Voice Cloning",
    featureList: [
      "Real-Time On-Device Phoneme Lip-Sync Generation",
      "State-Driven Presence Transitions (Idle, Listening, Thinking, Speaking)",
      "Zero-Shot Neural Voice Cloning from a 5–30s Audio Clip",
      "Per-Avatar Checksum-Verified 24kHz Voice Profiles",
      "Multi-Avatar Instant Character Switching On-Device",
    ],
    headings: {
      capabilities: "Custom Digital Human Rendering & Voice Cloning Capabilities",
      workflow: "How Custom Branded AI Avatars Are Built & Deployed",
      useCases: "Branded Digital Human Applications Across Industries",
      faq: "Custom AI Avatar & Voice Cloning FAQs",
    },
    relatedLinks: [
      { label: "Corporate Headquarters & Reception Solutions", href: "/industries/corporate", category: "Industry" },
      { label: "Luxury Hospitality & Tourism Concierge", href: "/industries/tourism", category: "Industry" },
      { label: "Banking & Financial Advisory Solutions", href: "/industries/banking", category: "Industry" },
      { label: "Trade Shows, Expos & Events", href: "/events", category: "Industry" },
      { label: "Guide: What Is a Digital Human Avatar?", href: "/blog/what-is-a-digital-human-avatar", category: "Guide" },
    ],
    faqs: [
      {
        question: "How long does voice cloning take to set up?",
        answer:
          "Voice cloning takes under 5 minutes. You upload a 5 to 30 second clean audio recording, and our system pre-encodes the neural voice profile automatically.",
      },
      {
        question: "Does the voice cloning require cloud connections during operation?",
        answer:
          "No. Once the voice profile is encoded into the avatar package, all neural voice synthesis runs 100% locally on your device's GPU with zero internet connection required.",
      },
      {
        question: "Can one kiosk host multiple different avatars?",
        answer:
          "Yes! A single kiosk can store multiple persona packages and allow visitors to switch between characters on screen instantly.",
      },
      {
        question: "What happens if I don't provide a voice recording?",
        answer:
          "The platform automatically assigns a high-quality, gender-correct neural fallback voice matched to your avatar's persona.",
      },
    ],
  },

  "persona-management": {
    slug: "persona-management",
    metaTitle: "Enterprise AI Persona Management & Brand Safety | DIHUAVA",
    metaDescription:
      "Swap kiosk roles across retail, banking, and healthcare with zero-code persona packages, brand safety guardrails, and ephemeral session privacy on DIHUAVA.",
    softwareName: "DIHUAVA Enterprise AI Persona Management & Brand Safety",
    featureList: [
      "Zero-Code Self-Contained Persona Package (.zip) Swaps",
      "Pre-Generated Opening Greetings with Zero Thinking Pause",
      "Domain Intent Classification and Multi-Turn Follow-Up Routing",
      "Ephemeral Session Memory Auto-Wiped Upon Visitor Exit",
      "Real-Time Visitor Barge-In and Idle Screen Video Advertising",
    ],
    headings: {
      capabilities: "Multi-Vertical Persona Governance & Brand Safety Controls",
      workflow: "How Zero-Code Persona Swapping Works Across Kiosks",
      useCases: "Multi-Location Persona Deployments Across Verticals",
      faq: "Enterprise AI Persona Management FAQs",
    },
    relatedLinks: [
      { label: "Retail & Luxury Showroom Solutions", href: "/industries/retail", category: "Industry" },
      { label: "Healthcare & Hospital Reception Solutions", href: "/industries/healthcare", category: "Industry" },
      { label: "Banking VIP Lounge Solutions", href: "/industries/banking", category: "Industry" },
      { label: "Trade Shows & Exhibition Booths", href: "/events", category: "Industry" },
      { label: "Guide: AI Digital Human Fleet Management", href: "/blog/ai-digital-human-fleet-management", category: "Guide" },
    ],
    faqs: [
      {
        question: "Do we need software developers to change our avatar's role?",
        answer:
          "No! Persona packages are completely self-contained. You drop a new package into the dashboard, and the software transforms roles automatically.",
      },
      {
        question: "Can a visitor interrupt the avatar while it is talking?",
        answer:
          "Yes. Our barge-in feature detects incoming visitor speech mid-sentence, causing the avatar to stop speaking immediately and listen.",
      },
      {
        question: "Is customer data stored permanently during conversations?",
        answer:
          "No. Session memory retains context only while the visitor is present. As soon as the interaction ends, all personal data is wiped.",
      },
      {
        question: "What does the kiosk display when no one is talking to it?",
        answer:
          "The display runs your brand's idle ad video reel, automatically waking and greeting visitors when someone approaches.",
      },
    ],
  },
};
