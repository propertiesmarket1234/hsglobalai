/**
 * HS Global AI - Company Knowledge Base & Visitor Session Utilities
 * Grounded in official company information, facilities, leadership, and product specs.
 */

export interface VisitorProfile {
  name?: string;
  role?: string;
  company?: string;
}

export interface SessionMemoryRecord {
  profile: VisitorProfile;
  lastUpdated: number;
}

// In-memory session store on the server, keyed by sessionId
const globalSessionStore = new Map<string, SessionMemoryRecord>();

export function getSessionProfile(sessionId: string): VisitorProfile {
  const record = globalSessionStore.get(sessionId);
  if (!record) return {};
  // Expire after 24 hours of inactivity
  if (Date.now() - record.lastUpdated > 24 * 60 * 60 * 1000) {
    globalSessionStore.delete(sessionId);
    return {};
  }
  return record.profile;
}

export function updateSessionProfile(
  sessionId: string,
  updates: Partial<VisitorProfile>
): VisitorProfile {
  const existing = getSessionProfile(sessionId);
  const merged: VisitorProfile = {
    ...existing,
    ...(updates.name ? { name: updates.name.trim() } : {}),
    ...(updates.role ? { role: updates.role.trim() } : {}),
    ...(updates.company ? { company: updates.company.trim() } : {}),
  };

  globalSessionStore.set(sessionId, {
    profile: merged,
    lastUpdated: Date.now(),
  });

  return merged;
}

/**
 * Intelligent extraction of visitor name, role, and company from incoming messages
 */
export function extractVisitorInformation(
  message: string,
  existingProfile?: VisitorProfile
): VisitorProfile {
  const text = message.trim();
  const profile: VisitorProfile = { ...(existingProfile || {}) };

  // 1. Name extraction
  // Patterns like:
  // "My name is John Smith"
  // "I am Sarah Connor" / "I'm John"
  // "Call me Alex"
  // "This is David"
  const namePatterns = [
    /(?:my name is|call me|this is)\s+([A-Z][a-zA-Z]*(?:\s+[A-Z][a-zA-Z]*){0,2})/i,
    /(?:^|\b)(?:i am|i'm)\s+([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+)?)(?:\s*[,.]|\s+and|\s+from|\s+the|\s+a|\s+an|\s+working|\s+today|\s*$)/i,
  ];

  for (const pattern of namePatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      let candidate = match[1].trim();
      // Remove trailing punctuation or conversational words
      candidate = candidate.replace(/\s+(?:and|from|the|working|today)$/i, "").trim();
      const lower = candidate.toLowerCase();
      // Blacklist common filler words that match "I am ..."
      const blacklist = [
        "interested", "looking", "trying", "wondering", "asking", "here", 
        "just", "a", "an", "the", "working", "new", "curious", "writing",
        "calling", "reaching", "contacting", "from", "very", "so", "ready"
      ];
      if (!blacklist.includes(lower) && candidate.length >= 2 && candidate.length <= 40) {
        profile.name = candidate;
        break;
      }
    }
  }

  // 2. Role extraction
  // Patterns like:
  // "My job role is Enterprise Architect"
  // "I am a Product Director"
  // "I work as a Senior Engineer"
  // "My role is CTO"
  // "My job title is IT Manager"
  const rolePatterns = [
    /(?:my (?:job role|job title|role|title|position) is)\s+([^,.;\n]+)/i,
    /(?:work as an?|i am an?|i'm an?)\s+([A-Za-z\s&/-]{3,45}?)(?:\s+(?:at|in|for|with)\s+|\.|$|,)/i,
  ];

  for (const pattern of rolePatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      let candidate = match[1].trim();
      // If company was attached like "Enterprise Architect at Galactic Media", strip company from role
      const atMatch = candidate.match(/^(.+?)\s+(?:at|in|for|with)\s+([A-Z][A-Za-z0-9\s&.,'-]+)$/i);
      if (atMatch) {
        candidate = atMatch[1].trim();
        if (!profile.company) {
          profile.company = atMatch[2].replace(/\s+(?:today|now|here)$/i, "").trim();
        }
      }
      candidate = candidate.replace(/\s+(?:at|in|for|with)\s+.*$/i, "").trim();
      const lower = candidate.toLowerCase();
      const blacklist = ["visitor", "user", "person", "human", "customer", "client", "guy"];
      if (!blacklist.includes(lower) && candidate.length >= 2 && candidate.length <= 50) {
        profile.role = candidate;
        break;
      }
    }
  }

  // 3. Company extraction
  // Patterns like:
  // "I work at Acme Corp"
  // "from Microsoft"
  // "My company is Tesla"
  // "representing Horizon Healthcare"
  // "at Galactic Media"
  const companyPatterns = [
    /(?:my company is|our company is|from company)\s+([A-Za-z0-9\s&.,'-]{2,50}?)(?:\.|$|,|\s+today)/i,
    /(?:work at|work for|employed at|representing|from|\bat)\s+([A-Z][A-Za-z0-9\s&.,'-]{1,50}?)(?:\.|$|,|\s+as\s+|\s+and\s+|\s+today\b)/i,
  ];

  for (const pattern of companyPatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      let candidate = match[1].trim();
      candidate = candidate.replace(/\s+(?:today|now|here)$/i, "").trim();
      const lower = candidate.toLowerCase();
      const blacklist = ["here", "home", "remote", "abroad", "there", "india", "singapore", "china", "us", "usa"];
      if (!blacklist.includes(lower) && candidate.length >= 2 && candidate.length <= 50) {
        profile.company = candidate;
        break;
      }
    }
  }

  return profile;
}

/**
 * Detects if the visitor is asking a personal memory question
 */
export function detectPersonalQuery(message: string): {
  isPersonal: boolean;
  type?: "name" | "role" | "company" | "all";
} {
  const m = message.trim().toLowerCase();

  // What is my name? / Who am I?
  if (
    /\b(?:what(?:'s| is) my name|who am i|do you (?:know|remember) my name|can you tell me my name|what do you call me)\b/i.test(m)
  ) {
    return { isPersonal: true, type: "name" };
  }

  // What is my role / job title / job role?
  if (
    /\b(?:what(?:'s| is) my (?:role|job|job role|title|position)|what do i do|do you remember my (?:role|job|job role)|my (?:role|job|job role|job title)\?)\b/i.test(m)
  ) {
    return { isPersonal: true, type: "role" };
  }

  // What is my company / where do I work?
  if (
    /\b(?:what(?:'s| is) my company|where do i work|(?:what|which) company do i work for|who do i work for|do you remember my company|my company\?)\b/i.test(m)
  ) {
    return { isPersonal: true, type: "company" };
  }

  // All / General personal memory
  if (
    /\b(?:what do you know about me|do you remember me|tell me about myself|what information do you have about me|what have i told you about myself|who am i and where do i work)\b/i.test(m)
  ) {
    return { isPersonal: true, type: "all" };
  }

  return { isPersonal: false };
}

/**
 * Generates an accurate, polite personal memory response using visitor profile
 */
export function generatePersonalResponse(
  type: "name" | "role" | "company" | "all",
  profile?: VisitorProfile
): string {
  const p = profile || {};

  switch (type) {
    case "name": {
      if (p.name) {
        if (p.role && p.company) {
          return `Your name is **${p.name}**, and you are a **${p.role}** at **${p.company}**. How can I help you today?`;
        }
        if (p.company) {
          return `Your name is **${p.name}**, and you're with **${p.company}**.`;
        }
        return `Your name is **${p.name}**. How can I assist you today?`;
      }
      return "I don't have your name recorded yet in our conversation! May I ask what your name is, and which company you represent?";
    }

    case "role": {
      if (p.role) {
        if (p.company) {
          return `You mentioned that your role is **${p.role}** at **${p.company}**.`;
        }
        return `You mentioned that you work as a **${p.role}**.`;
      }
      return "You haven't shared your role or job title with me yet. What is your role or position at your organization?";
    }

    case "company": {
      if (p.company) {
        if (p.role) {
          return `You work at **${p.company}** as a **${p.role}**.`;
        }
        return `You mentioned that you represent **${p.company}**.`;
      }
      return "You haven't shared your company or organization with me yet. Which company or institution do you represent?";
    }

    case "all":
    default: {
      const parts: string[] = [];
      if (p.name) parts.push(`• **Name:** ${p.name}`);
      if (p.role) parts.push(`• **Role / Title:** ${p.role}`);
      if (p.company) parts.push(`• **Company:** ${p.company}`);

      if (parts.length > 0) {
        return `Here is the information you have shared with me during this session:\n\n${parts.join("\n")}\n\nHow can I help you explore our AI Digital Humans or 3D Holographic solutions?`;
      }
      return "I don't have any personal details recorded about you yet. Could you please share your name, role, and the company you represent so I can provide tailored assistance?";
    }
  }
}

/**
 * Detects if the question is asking about HS Global AI company knowledge
 */
export function detectCompanyQuery(message: string): {
  isCompany: boolean;
  topic?: "founder" | "established" | "products" | "offline" | "industries" | "overview" | "locations" | "languages" | "contact";
} {
  const m = message.trim().toLowerCase();

  // 1. Founder
  if (
    /\b(?:who (?:is|was) (?:the )?(?:founder|creator|owner)|who founded|founded by)\b/i.test(m) &&
    /\b(?:hs global|hs global ai|dihuava|this company|the company|your company|you)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "founder" };
  }
  if (/\b(?:who is the founder|who founded hs global ai|who founded hs global|who is your founder|founder of hs global ai|founder of hs global)\b/i.test(m)) {
    return { isCompany: true, topic: "founder" };
  }

  // 2. Established / Founded Date
  if (
    /\b(?:when (?:was|is) (?:hs global|hs global ai|the company|it) (?:established|founded|started|created|incorporated)|(?:founding|establishment) date|when was hs global ai established)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "established" };
  }

  // 3. Products
  if (
    /\b(?:what products (?:does|do) (?:you|hs global|hs global ai) offer|what products do you offer|what are (?:the |your )?products|what products does hs global ai offer|products of hs global ai)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "products" };
  }

  // 4. Offline / Air-Gapped
  if (
    /\b(?:does (?:it|dihuava) work offline|work offline|operate offline|offline capability|run offline|work without internet)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "offline" };
  }

  // 5. Industries
  if (
    /\b(?:which industries|what industries|industries (?:does|do) (?:you|hs global|hs global ai) serve|which industries does hs global ai serve|target industries|sectors served)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "industries" };
  }

  // 6. Locations / HQ
  if (
    /\b(?:where (?:are you|is hs global|is your company|is the company)|where (?:is|are) (?:the |your )?(?:headquarters|hq|office|offices|location|facilities)|address)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "locations" };
  }

  // 7. Languages
  if (
    /\b(?:how many languages|what languages|languages supported|multilingual|accent recognition)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "languages" };
  }

  // 8. Company Overview
  if (
    /\b(?:what (?:is|does) hs global ai|tell me about hs global ai|about hs global|company background)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "overview" };
  }

  // 9. Contact
  if (
    /\b(?:contact|email|phone number|sales team|get in touch|reach out)\b/i.test(m) &&
    /\b(?:how|what|where)\b/i.test(m)
  ) {
    return { isCompany: true, topic: "contact" };
  }

  return { isCompany: false };
}

/**
 * Returns strictly verified company knowledge response without hallucination
 */
export function getCompanyKnowledgeResponse(
  topic: "founder" | "established" | "products" | "offline" | "industries" | "overview" | "locations" | "languages" | "contact"
): string {
  switch (topic) {
    case "founder":
      return `The official founder of **HS Global AI** is **SUBBA RAO MOTUPALLI**.`;

    case "established":
      return `**HS Global AI** was established on **17 May 2022**.`;

    case "products":
      return `**HS Global AI** offers three core products:

1. **DIHUAVA:** Autonomous interactive AI Digital Human platform engineered for enterprise customer engagement, intelligent concierge assistance, and real-time multilingual communication.
2. **Holographic Display:** Transparent volumetric 3D holographic display cabinets that present life-like digital humans with realistic depth and presence.
3. **Spatial Display:** Glasses-free 3D spatial displays delivering immersive visual depth without requiring 3D glasses.`;

    case "offline":
      return `Yes, **DIHUAVA** is engineered with on-device AI capabilities that allow it to operate **100% offline and air-gapped** on dedicated local hardware, ensuring complete data privacy, enterprise security, and continuous operation without any external cloud dependencies.`;

    case "industries":
      return `**HS Global AI** serves key enterprise industries, including:

• **Retail & Luxury Flagships** (Interactive store concierge, product advisory, and smart shopping navigation)
• **Healthcare & Hospitals** (Compassionate patient wayfinding, non-clinical intake navigation, and department directions)
• **Banking & Financial Services** (Branch customer advisory, smart reception, and account assistance)
• **Corporate Headquarters** (Front-desk greeting, visitor check-in, and directory navigation)
• **Events, Expos & Museums** (Multilingual digital human docents and interactive exhibition presentations)
• **Higher Education** (Campus directory assistance, student navigation, and admissions guidance)`;

    case "overview":
      return `**HS Global AI** was established on **17 May 2022** by founder **SUBBA RAO MOTUPALLI**. The company develops enterprise-grade **AI Digital Humans (DIHUAVA)**, **Holographic Displays**, and **Spatial Displays** to deliver intelligent, interactive, and privacy-first digital human solutions across physical and digital environments.`;

    case "locations":
      return `**HS Global AI** maintains facilities including its Headquarters at Paya Lebar Square, Singapore, an Engineering Center in Vijayawada, India, and an Optical Hardware Lab in Shenzhen, China. For direct verified inquiries, please reach out via [sales@hsglobalai.com](mailto:sales@hsglobalai.com).`;

    case "languages":
      return `**DIHUAVA** natively supports **180+ global languages** with real-time automatic language detection and dialect adaptation.`;

    case "contact":
      return `You can connect with the HS Global AI team through our official email at [sales@hsglobalai.com](mailto:sales@hsglobalai.com) or visit our website at [https://www.hsglobalai.com](https://www.hsglobalai.com).`;
  }
}

/**
 * Builds an augmented prompt providing visitor context & verified company knowledge to upstream webhook
 */
export function buildAugmentedPrompt(
  userMessage: string,
  profile?: VisitorProfile
): string {
  const contextParts: string[] = [];

  // 1. Visitor Profile Context
  if (profile && (profile.name || profile.role || profile.company)) {
    const details = [
      profile.name ? `Name: ${profile.name}` : null,
      profile.role ? `Job Title/Role: ${profile.role}` : null,
      profile.company ? `Company: ${profile.company}` : null,
    ].filter(Boolean).join(", ");
    contextParts.push(`[Visitor Information: ${details}]`);
  }

  // 2. Strict Verified Company Knowledge Context
  contextParts.push(
    `[Verified Company Knowledge:
- Company Name: HS Global AI
- Official Founder: SUBBA RAO MOTUPALLI (Strict rule: The founder is SUBBA RAO MOTUPALLI. Never state the company was founded by an executive team or unknown founders).
- Established Date: 17 May 2022
- Products: DIHUAVA, Holographic Display, Spatial Display.
- Offline Capability: DIHUAVA operates 100% offline and air-gapped on-device.
- Industries Served: Retail, Healthcare, Banking, Corporate Headquarters, Events/Expos/Museums, and Education.
- Strict Instruction: Only provide verified company facts. Never invent founders, addresses, or specifications. If any detail is unavailable, state politely that it is not currently available.]`
  );

  return `${contextParts.join("\n")}\n\nUser Question: ${userMessage}`;
}
