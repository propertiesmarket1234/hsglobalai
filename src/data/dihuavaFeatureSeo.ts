export interface FeatureFaqItem {
  question: string;
  answer: string;
}

export interface FeatureRelatedLink {
  label: string;
  href: string;
  category: "Industry" | "Guide";
}

export interface P1FeatureSeoConfig {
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
 * Server-safe single source of truth strictly for Phase 2A (Track 2 P1) DIHUAVA feature pages.
 * P2 feature slugs (`avatar-customization`, `persona-management`) are intentionally excluded here.
 */
export const P1_DIHUAVA_FEATURE_SEO: Record<string, P1FeatureSeoConfig> = {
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
    metaTitle: "Multilingual AI Avatar Software (29+ Languages) | DIHUAVA",
    metaDescription:
      "Offline multilingual AI avatar software with automatic speech recognition and synthesis in 29+ global & 7 Indian languages—no cloud API fees. Book a demo.",
    softwareName: "DIHUAVA Multilingual AI Avatar & Speech Engine",
    featureList: [
      "29+ Global Spoken Languages On-Device",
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
};
