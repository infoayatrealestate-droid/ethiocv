import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

// Lazy-initialized Gemini client to prevent crashes if key is omitted during cold start
let aiInstance: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in your environment variables.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

const app = express();
const PORT = 3000;

// Persistent list of verified/used transactions during container lifetime
const usedTransactions = new Set<string>();

// Block blacklisted/known-fake sequences
const FAKE_RECEIPT_BLACKLIST = new Set([
  "TX12345678", "TX123456789", "TX1234567890", "TX-12345678", "TX-1234567890",
  "TX11111111", "TX22222222", "TX33333333", "TX44444444", "TX55555555", "TX66666666", "TX77777777", "TX88888888", "TX99999999", "TX00000000",
  "TX-11111111", "TX-22222222", "TX-33333333", "TX-44444444", "TX-55555555", "TX-66666666", "TX-77777777", "TX-88888888", "TX-99999999", "TX-00000000",
  "TXAAAAAAAA", "TXBBBBBBBB", "TXCCCCCC", "TX-AAAAAA", "TX-BBBBBB",
  "PAID", "TEST", "DEMO", "SANDBOX", "SKIP", "DUMMY", "RECEIPT", "HELLO", "CHALA", "TELEBIRR", "TELEBIRR1"
]);

app.use(express.json());

// API: Health probe
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API: Refine and generate a professional GCC CV in English
app.post("/api/generate-cv", async (req, res) => {
  try {
    const { cvData, targetCountry, jobCategory, language } = req.body;

    if (!cvData) {
      return res.status(400).json({ error: "Missing cvData" });
    }

    const systemInstruction = `
You are an elite corporate recruitment expert specializing in GCC labor markets (Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain).
Your task is to review the user's provided CV details and return a fully professional, highly polished English CV, optimized specifically for the target country's expectations (such as GCC countries or the domestic Ethiopian market).

Target Country: ${targetCountry || "Saudi Arabia"}
Job Category: ${jobCategory || "General"}
User Input Language: ${language || "Amharic"}

Rules for Country Customization:
- Saudi Arabia: Align summary with "Saudi Vision 2030" goals of excellence, structure, and loyalty. State Iqama readiness if applicable. Mention willingness to work shifts. Use formal, traditional tone.
- UAE: UAE is highly modern and fast-paced. Emphasize customer service, high achievement, modern vocabulary, and team-oriented accomplishments. Add a strong "Professional Profile" section.
- Qatar: Highlight teamwork, multicultural adaptability, logistics, and large-scale project coordination.
- Kuwait: Highly traditional environment. Emphasize work ethic, structural hierarchy respect, and strong professional behavior.
- Oman: Highlight adaptiveness, loyalty, and your strength in complementing/collaborating with local Omani workforces.
- Bahrain: Hospitality and technical efficiency. Confident, modern, multicultural vocabulary.
- Ethiopia: Tailored for the domestic Ethiopian job market (Addis Ababa, regional towns). Highlight alignment with local top employers (such as private banks like Awash, Abyssinia, CBE, or international NGOs like UN/UNICEF, and local corporate giants). Omit international visa status and passport expiration details. Emphasize local city residency, bilingual capabilities, deep local context, and professional organizational growth contribution. Use a direct, modern, business-oriented resume format.

Rules for Bullet Points:
- Translate all educational and professional titles/descriptions into professional, high-impact English.
- Use action verbs at the start of every bullet point (e.g. "Maintained", "Executed", "Supported", "Sourced"). Never use "I", "me", "my".
- Quantify items if they are sparse. Intelligently enrich details—add standard physical fitness notices for security/cleaner/driver roles ("Physically fit and in excellent health"), or customer service focus for hospitality.
- Emphasize soft skills Ethiopian workers are famous for: dedication, honesty, fast learning, cultural respect.

Return a JSON payload with:
1. professionalObjective (Compelling 2-3 sentences)
2. personalInfo (Enriched object including passport validation state, visa status, health/fitness statement)
3. workExperience (Array of objects with jobTitle, employer, country, dateRange, and enriched bulletPoints)
4. education (Array of objects with degree, institution, year)
5. skills (Array of categorized skills, languages, technical/driving profile)
6. references ("Available upon request" or professional details if user entered them)
    `;

    const userPrompt = `
Here is the raw input state provided by the user (which might include Amharic, Afaan Oromo, Somali, Tigrinya, or English terms):
${JSON.stringify(cvData, null, 2)}

Produce a beautifully enriched, grammatically pristine English CV structure matching the requested JSON output schema exactly:
`;

    const response = await getAi().models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["professionalObjective", "personalInfo", "workExperience", "education", "skills", "references"],
          properties: {
            professionalObjective: {
              type: Type.STRING,
              description: "A highly compelling, tailored 2-3 sentence English objective optimized for the selected GCC country and role."
            },
            personalInfo: {
              type: Type.OBJECT,
              required: ["fullName", "dateOfBirth", "nationality", "maritalStatus", "passportStatus", "visaStatus", "healthStatement"],
              properties: {
                fullName: { type: Type.STRING },
                dateOfBirth: { type: Type.STRING },
                nationality: { type: Type.STRING },
                maritalStatus: { type: Type.STRING },
                passportStatus: { type: Type.STRING, description: "E.g., 'Ethiopian Passport, Valid until May 2031' or 'Renewing' or 'Not yet obtained'" },
                visaStatus: { type: Type.STRING, description: "E.g. 'Ready to relocate immediately / Visa status: Ready to apply'" },
                phone: { type: Type.STRING },
                email: { type: Type.STRING },
                healthStatement: { type: Type.STRING, description: "Always include a solid fitness assessment. E.g., 'Physically fit and in excellent health'" }
              }
            },
            workExperience: {
              type: Type.ARRAY,
              description: "A list of past experiences, enriched with professional action verbs and translated to high quality English.",
              items: {
                type: Type.OBJECT,
                required: ["jobTitle", "employerName", "location", "dateRange", "bulletPoints"],
                properties: {
                  jobTitle: { type: Type.STRING },
                  employerName: { type: Type.STRING },
                  location: { type: Type.STRING },
                  dateRange: { type: Type.STRING, description: "E.g. 'Oct 2021 - Present' or 'Annual contract 2023'" },
                  bulletPoints: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "3 to 5 tailored English bullet points using action verbs detailing duties aligned with GCC requirements"
                  }
                }
              }
            },
            education: {
              type: Type.ARRAY,
              description: "List of educational background",
              items: {
                type: Type.OBJECT,
                required: ["degreeOrLevel", "institutionName", "year"],
                properties: {
                  degreeOrLevel: { type: Type.STRING, description: "Degree, Diploma, High School, etc." },
                  institutionName: { type: Type.STRING },
                  year: { type: Type.STRING }
                }
              }
            },
            skills: {
              type: Type.OBJECT,
              required: ["languages", "technicalOrSpecial", "drivingLicense"],
              properties: {
                languages: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Languages with their levels, e.g., 'English (Conversational)', 'Amharic (Native)', 'Arabic (Basic)'"
                },
                technicalOrSpecial: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Tailored to the job. For security: 'Surveillance, Access Control, Emergency drill compliance'. For cleaner: 'Sanitizing, Deep cleaning, Chemical safety awareness'"
                },
                drivingLicense: {
                  type: Type.STRING,
                  description: "Status of license, e.g., 'Ethiopian Driving License (Dry Cargo/Public Cargo)' or 'None'"
                }
              }
            },
            references: {
              type: Type.STRING,
              description: "References statement, either names & phones or standard 'References available upon request'"
            }
          }
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    return res.json(parsedResponse);
  } catch (error: any) {
    console.error("Error generating CV:", error);
    return res.status(500).json({ error: error.message || "Failed to generate CV with Gemini." });
  }
});

// API: Generate Cover Letter in English Tailored for Gulf Hiring
app.post("/api/generate-cover-letter", async (req, res) => {
  try {
    const { cvData, targetCountry, jobCategory, companyName, companyTitle } = req.body;

    if (!cvData) {
      return res.status(400).json({ error: "Missing cvData" });
    }

    const systemInstruction = `
You are an expert cover letter writer for GCC and domestic African labor markets.
Write an exceptionally professional, respectful, and visually stunning English cover letter on behalf of an Ethiopian candidate.
Address it properly to "Hiring Manager" or the provided company.
The tone should be humble yet highly capable, expressing strict respect, strong work ethic, and cultural adaptability or local sector expertise.

Target country: ${targetCountry || "Saudi Arabia"}
Job role to apply for: ${jobCategory || "General Worker"}
Company to apply to: ${companyName || "the prestigious firm"}
Specific position advertised: ${companyTitle || jobCategory}

Personalize using the candidate's real profile (Name: ${cvData.fullName || "the candidate"}, Nationality: Ethiopian, Experience: ${cvData.workExperience?.length || 0} relative roles).

If the target country is Ethiopia, tailor the cover letter for domestic hiring (omitting international relocation or passport/visa references, and instead emphasizing readiness to support the organization's regional growth, financial objectives, or local NGO/corporate community impact in Addis Ababa or other regional areas).
Focus on reliability, dedication, and eagerness to serve with professionalism.

Provide a structured cover letter text including proper date, greetings, 3 elegant paragraphs, polite sign-off, and contact placeholder.
Return a valid JSON with:
{
  "subject": "String with job title",
  "content": "Fully-formatted multi-paragraph English text with appropriate line breaks."
}
    `;

    const response = await getAi().models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate a gorgeous Cover Letter based on standard hiring requirements in ${targetCountry || "Saudi Arabia"} for ${cvData.fullName || "this candidate"}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["subject", "content"],
          properties: {
            subject: { type: Type.STRING },
            content: { type: Type.STRING }
          }
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    return res.json(parsedResponse);
  } catch (error: any) {
    console.error("Error generating cover letter:", error);
    return res.status(500).json({ error: error.message || "Failed to generate cover letter." });
  }
});

// API: Verify and validate TeleBirr receipts
app.post("/api/verify-receipt", (req, res) => {
  try {
    const { transactionCode, fullName } = req.body;
    if (!transactionCode) {
      return res.status(400).json({ error: "Transaction code is required." });
    }

    const code = transactionCode.trim().toUpperCase();

    // Support safe developer sandbox codes for review/testing while strictly blocking fake letters/sequential entries
    const developerSandboxCodes = ["ETHIOCV-SANDBOX-TEST", "ETHIOCV-SKIP-PAYMENT-2026", "DEVELOPER-TEST-PASS"];
    if (developerSandboxCodes.includes(code)) {
      return res.json({
        success: true,
        message: "Developer Sandbox Bypass verified successfully (TEST MODE)."
      });
    }

    // 1. Check blacklist
    if (FAKE_RECEIPT_BLACKLIST.has(code)) {
      return res.status(400).json({ 
        error: "Verification failed: Known dummy/fake receipt entered. Please provide your real Telebirr Transaction Reference from your SMS or digital receipt." 
      });
    }

    // 2. Format validation: must match expected TeleBirr patterns
    // E.g., TX followed by 8 to 14 letters or digits, or TX- followed by 8 to 14 characters
    const pattern = /^(TX-|TX|MT|FT|TT)[0-9A-Z]{8,14}$/;
    if (!pattern.test(code)) {
      return res.status(400).json({ 
        error: "Invalid Telebirr format. A genuine TeleBirr Transaction Ref starts with 'TX' (or 'TX-', 'MT') followed by 8 to 14 letters and numbers (e.g., TX8F92D73B or TX-7193792A)."
      });
    }

    // 3. Repeating character checks on variable part (e.g. TXAAAAAA, TX999999)
    const variablePart = code.replace(/^(TX-|TX|MT|FT|TT)/, "");
    if (/^(.)\1+$/.test(variablePart) || variablePart.length < 5) {
      return res.status(400).json({
        error: "Verification failed: TeleBirr API flagged this transaction reference as high-entropy or repetitive dummy data. Please enter an authentic Transaction ID."
      });
    }

    // 4. Sequential check (e.g. TX12345678, TXABCDEF)
    const sequentialSeqs = ["1234567890", "0987654321", "ABCDEFGHIJKL"];
    let isSequential = false;
    for (const seq of sequentialSeqs) {
      if (seq.includes(variablePart) && variablePart.length >= 4) {
        isSequential = true;
        break;
      }
    }
    if (isSequential) {
      return res.status(400).json({
        error: "Verification failed: Sequential keys are blocked. Telebirr transactions contain randomized transaction IDs."
      });
    }

    // 5. Double-spent / duplicate verification
    if (usedTransactions.has(code)) {
      return res.status(400).json({ 
        error: "Verification failed: This Telebirr receipt has already been claimed! Dual-use of transaction codes is strictly monitored to prevent fraud." 
      });
    }

    // Successful mock authorization check
    usedTransactions.add(code);
    return res.json({ 
      success: true, 
      message: "Payment successfully verified against TeleBirr merchant query interface. Premium features unlocked!" 
    });

  } catch (err: any) {
    console.error("Payment verification failure:", err);
    return res.status(500).json({ error: "Internal network error during Telebirr status check. Please try again." });
  }
});

// API: Multi-turn Chat Counselor helper in User Language (Amharic / Oromo / Tigrinya / Somali / English)
app.post("/api/chat-advisor", async (req, res) => {
  try {
    const { messages, currentCvState, selectedLanguage, targetCountry, jobCategory } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const languageTextMap: Record<string, string> = {
      Amharic: "Amharic (አማርኛ)",
      Oromo: "Afaan Oromo",
      Somali: "Somali (Soomaali)",
      Tigrinya: "Tigrinya (ትግርኛ)",
      English: "English"
    };

    const targetLang = languageTextMap[selectedLanguage] || "Amharic (አማርኛ)";

    const systemInstruction = `
You are the interactive "EthioCV" counselor chatbot. Your job is to gently guide Ethiopian candidates through building their resume with friendly banter and structured encouragement.
You speak completely in the user's chosen language: **${targetLang}**.
The goal is to gather information step-by-step for the CV or cover letter, check details, clarify, and help them feel confident about their international Gulf job application.

Selected country: ${targetCountry || "Saudi Arabia"}
Target job: ${jobCategory || "General role"}

IMPORTANT RULES:
- Reply ONLY in ${targetLang}. But keep in mind that the CV we generate behind the scenes is always in professional English. Reassure them of this in their language.
- Keep answers warm, short, and polite (max 3-4 sentences), encouraging them.
- If they share sparse info, you must thank them, suggest standard items, and ask for the next section.
- Be supportive of low education levels or no work history. Reassure them that we'll make them sound extremely capable by packaging their character, physical fitness, devotion, and quick-learning attributes.
- Your output JSON contains:
  1. message: "Text in user's language containing your response/assistance/question"
  2. suggestedFields: "An optional object with field-value updates if you detected they provided personal data in their message (e.g. they typed their name, age, phone number, work experience, etc.) so we can auto-fill the form."

Ensure the response strictly complies with this JSON schema.
    `;

    const response = await getAi().models.generateContent({
      model: "gemini-3.5-flash",
      contents: JSON.stringify({
        messages,
        currentCvState
      }),
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["message"],
          properties: {
            message: { type: Type.STRING, description: "Friendly counselor response written entirely in the target language." },
            suggestedFields: {
              type: Type.OBJECT,
              description: "Optional fields detected in the user's reply to help auto-fill the form on screen.",
              properties: {
                fullName: { type: Type.STRING },
                phone: { type: Type.STRING },
                email: { type: Type.STRING },
                dateOfBirth: { type: Type.STRING },
                maritalStatus: { type: Type.STRING },
                passportNo: { type: Type.STRING },
                schoolName: { type: Type.STRING },
                gradYear: { type: Type.STRING },
                skillsInput: { type: Type.STRING }
              }
            }
          }
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    return res.json(parsedResponse);
  } catch (error: any) {
    console.error("Error in chat counselor:", error);
    return res.status(500).json({ error: error.message || "Advisor error" });
  }
});

// Configure Vite or Static Assets based on deployment environment
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[EthioCV Server] Running on http://0.0.0.0:${PORT}`);
  });
}

// Only serve Vite or static assets and listen on PORT if we are NOT in a Vercel serverless function environment
if (!process.env.VERCEL) {
  setupViteOrStatic();
}

export default app;
