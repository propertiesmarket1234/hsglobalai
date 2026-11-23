// Complete Automated Test Suite for DIHUAVA Chatbot Memory & Company Knowledge
import {
  extractVisitorInformation,
  detectPersonalQuery,
  generatePersonalResponse,
  detectCompanyQuery,
  getCompanyKnowledgeResponse,
  getSessionProfile,
  updateSessionProfile,
} from "../src/data/companyKnowledge.ts";

let passed = 0;
let failed = 0;

function assert(condition, testName, details = "") {
  if (condition) {
    console.log(`✓ PASS: ${testName}`);
    passed++;
  } else {
    console.error(`✗ FAIL: ${testName} - ${details}`);
    failed++;
  }
}

async function runTests() {
  console.log("==================================================================");
  console.log("DIHUAVA AI Chatbot - Grounded Company Knowledge & Memory Verification");
  console.log("==================================================================\n");

  // -------------------------------------------------------------
  // Test 1: Verified Founder Information
  // -------------------------------------------------------------
  console.log("[Verification 1]: Founder Information");
  const qFounder = "Who is the founder of HS Global AI?";
  const cFounder = detectCompanyQuery(qFounder);
  assert(cFounder.isCompany && cFounder.topic === "founder", "Detects 'Who is the founder of HS Global AI?'");
  const ansFounder = getCompanyKnowledgeResponse(cFounder.topic);
  assert(
    ansFounder.includes("SUBBA RAO MOTUPALLI"),
    "Official founder is correctly identified as 'SUBBA RAO MOTUPALLI'",
    ansFounder
  );
  assert(
    !ansFounder.toLowerCase().includes("executive team"),
    "Strict rule: Never answers that company was founded by an executive team",
    ansFounder
  );

  // -------------------------------------------------------------
  // Test 2: Established Date
  // -------------------------------------------------------------
  console.log("\n[Verification 2]: Company Established Date");
  const qEstablished = "When was HS Global AI established?";
  const cEstablished = detectCompanyQuery(qEstablished);
  assert(cEstablished.isCompany && cEstablished.topic === "established", "Detects 'When was HS Global AI established?'");
  const ansEstablished = getCompanyKnowledgeResponse(cEstablished.topic);
  assert(
    ansEstablished.includes("17 May 2022"),
    "Company establishment date is verified as '17 May 2022'",
    ansEstablished
  );

  // -------------------------------------------------------------
  // Test 3: Verified Products
  // -------------------------------------------------------------
  console.log("\n[Verification 3]: Verified Products");
  const qProducts = "What products does HS Global AI offer?";
  const cProducts = detectCompanyQuery(qProducts);
  assert(cProducts.isCompany && cProducts.topic === "products", "Detects 'What products does HS Global AI offer?'");
  const ansProducts = getCompanyKnowledgeResponse(cProducts.topic);
  assert(
    ansProducts.includes("DIHUAVA") &&
    ansProducts.includes("Holographic Display") &&
    ansProducts.includes("Spatial Display"),
    "Lists verified core products: DIHUAVA, Holographic Display, Spatial Display",
    ansProducts
  );

  // -------------------------------------------------------------
  // Test 4: Offline / Air-Gapped Capabilities
  // -------------------------------------------------------------
  console.log("\n[Verification 4]: Offline / Air-Gapped Operation");
  const qOffline = "Does DIHUAVA work offline?";
  const cOffline = detectCompanyQuery(qOffline);
  assert(cOffline.isCompany && cOffline.topic === "offline", "Detects 'Does DIHUAVA work offline?'");
  const ansOffline = getCompanyKnowledgeResponse(cOffline.topic);
  assert(
    ansOffline.includes("100% offline and air-gapped") &&
    ansOffline.includes("without any external cloud dependencies"),
    "Answers accurately about offline air-gapped capabilities",
    ansOffline
  );

  // -------------------------------------------------------------
  // Test 5: Industries Served
  // -------------------------------------------------------------
  console.log("\n[Verification 5]: Industries Served");
  const qIndustries = "Which industries does HS Global AI serve?";
  const cIndustries = detectCompanyQuery(qIndustries);
  assert(cIndustries.isCompany && cIndustries.topic === "industries", "Detects 'Which industries does HS Global AI serve?'");
  const ansIndustries = getCompanyKnowledgeResponse(cIndustries.topic);
  assert(
    ansIndustries.includes("Retail") &&
    ansIndustries.includes("Healthcare") &&
    ansIndustries.includes("Banking") &&
    ansIndustries.includes("Corporate Headquarters"),
    "Lists verified enterprise industries served without hallucination",
    ansIndustries
  );

  // -------------------------------------------------------------
  // Test 6: Visitor Memory - "What is my name?" and "What is my job role?"
  // -------------------------------------------------------------
  console.log("\n[Verification 6]: Visitor Memory Persistence");
  const sessionId = "session_verified_" + Date.now();

  // Visitor shares information
  const userMsg = "Hello! My name is Arthur Dent and my job role is Enterprise Architect at Galactic Media.";
  const extracted = extractVisitorInformation(userMsg, getSessionProfile(sessionId));
  updateSessionProfile(sessionId, extracted);

  const activeProfile = getSessionProfile(sessionId);
  assert(activeProfile.name === "Arthur Dent", "Extracts and stores visitor name 'Arthur Dent'");
  assert(activeProfile.role?.toLowerCase().includes("enterprise architect"), "Extracts and stores visitor job role 'Enterprise Architect'");
  assert(activeProfile.company?.toLowerCase().includes("galactic media"), "Extracts and stores visitor company 'Galactic Media'");

  // Question: "What is my name?"
  const qName = "What is my name?";
  const pName = detectPersonalQuery(qName);
  assert(pName.isPersonal && pName.type === "name", "Detects 'What is my name?' personal query");
  const ansName = generatePersonalResponse(pName.type, activeProfile);
  assert(ansName.includes("Arthur Dent"), "Answers 'What is my name?' correctly using stored name", ansName);

  // Question: "What is my job role?"
  const qRole = "What is my job role?";
  const pRole = detectPersonalQuery(qRole);
  assert(pRole.isPersonal && pRole.type === "role", "Detects 'What is my job role?' personal query");
  const ansRole = generatePersonalResponse(pRole.type, activeProfile);
  assert(ansRole.includes("Enterprise Architect"), "Answers 'What is my job role?' correctly using stored job role", ansRole);

  // -------------------------------------------------------------
  // Test 7: Missing Information Handling (No Assumptions)
  // -------------------------------------------------------------
  console.log("\n[Verification 7]: Missing Information & Fallback Handling");
  const emptySession = "session_empty_" + Date.now();
  const emptyProfile = getSessionProfile(emptySession);

  const emptyNameAns = generatePersonalResponse("name", emptyProfile);
  assert(
    emptyNameAns.includes("I don't have your name") || emptyNameAns.includes("May I ask"),
    "Asks politely for name when missing, avoiding assumptions",
    emptyNameAns
  );

  const emptyRoleAns = generatePersonalResponse("role", emptyProfile);
  assert(
    emptyRoleAns.includes("You haven't shared your role") || emptyRoleAns.includes("What is your role"),
    "Asks politely for job role when missing, avoiding assumptions",
    emptyRoleAns
  );

  console.log("\n==================================================================");
  console.log(`TOTAL TEST RESULT: ${passed} Passed, ${failed} Failed`);
  console.log("==================================================================");

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
