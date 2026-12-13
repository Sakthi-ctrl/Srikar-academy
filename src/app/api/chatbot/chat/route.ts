import { NextRequest, NextResponse } from "next/server";
import { getKnowledgeBase } from "@/lib/knowledge-base";
import type { Course } from "@/lib/types";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function detectTamil(text: string): boolean {
  return /[\u0B80-\u0BFF]/.test(text);
}

function findMatchingCourses(query: string, courses: Course[]): Course[] {
  const q = query.toLowerCase();
  const scored = courses
    .map((c) => {
      let score = 0;
      const haystack = `${c.title} ${c.subtitle} ${c.shortDescription} ${c.categorySlug} ${c.tools.join(" ")}`.toLowerCase();
      for (const token of q.split(/\s+/).filter((t) => t.length > 2)) {
        if (haystack.includes(token)) score += 2;
      }
      if (q.includes("zoho") && haystack.includes("zoho")) score += 5;
      if (q.includes("tally") && haystack.includes("tally")) score += 5;
      if (q.includes("gst") && haystack.includes("gst")) score += 5;
      if (q.includes("python") && haystack.includes("python")) score += 5;
      if (q.includes("java") && haystack.includes("java")) score += 5;
      if ((q.includes("ai") || q.includes("ml") || q.includes("genai")) && haystack.includes("ai")) score += 4;
      if ((q.includes("data") || q.includes("analytics")) && haystack.includes("data")) score += 4;
      if ((q.includes("marketing") || q.includes("seo")) && haystack.includes("marketing")) score += 5;
      if ((q.includes("ux") || q.includes("ui") || q.includes("design") || q.includes("wordpress")) && haystack.includes("ux")) score += 5;
      if (q.includes("excel") && haystack.includes("excel")) score += 5;
      return { course: c, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((x) => x.course);
}

function buildFallbackReply(
  userText: string,
  lang: "en" | "ta",
  kb: Awaited<ReturnType<typeof getKnowledgeBase>>
): {
  reply: string;
  suggestedAction?: "courses" | "demo" | "callback" | "enquiry" | "contact" | "placement";
  recommendedCourses: Course[];
} {
  const q = userText.toLowerCase();
  const isTa = lang === "ta" || detectTamil(userText);

  // Fee / deadline / trainer / guarantee guardrails
  if (q.includes("fee") || q.includes("cost") || q.includes("price") || q.includes("emi") || q.includes("கட்டணம்")) {
    return {
      reply: isTa
        ? "பாடநெறி கட்டணம் மற்றும் தவணை (EMI) விவரங்களை எங்கள் சேர்க்கை (Admissions) குழு நேரடியாக உறுதிப்படுத்தும். நீங்கள் இலவச ஆலோசனை அல்லது Callback கோரிக்கையை சமர்ப்பிக்கலாம், அல்லது +91 98430 93936 என்ற எண்ணில் அழைக்கலாம்."
        : "Course fee details and payment options are confirmed directly by our admissions team so you receive accurate, up-to-date information. Would you like to request a callback or send an enquiry?",
      suggestedAction: "callback",
      recommendedCourses: [],
    };
  }

  if (q.includes("guarantee") || q.includes("100% job") || q.includes("assured job")) {
    return {
      reply: isTa
        ? "ஸ்ரீகரா அகாடமி தொழில்முறை Resume தயாரிப்பு, Mock Interviews மற்றும் நிறுவனங்களின் நேர்காணல் வாய்ப்புகளுக்கான Placement Assistance வழங்குகிறது. ஆனால் வேலை உத்தரவாதம் (Job Guarantee) வழங்கப்படுவதில்லை — இறுதி தேர்வு மாணவரின் திறன் மற்றும் நேர்காணல் செயல்திறனைப் பொறுத்தது."
        : kb.academy.placementNote,
      suggestedAction: "placement",
      recommendedCourses: [],
    };
  }

  if (q.includes("demo") || q.includes("trial") || q.includes("book") || q.includes("டெமோ")) {
    return {
      reply: isTa
        ? "நிச்சயமாக! கீழே உள்ள 'Book a Free Demo' மூலம் உங்கள் பெயர், பாடநெறி, விருப்பத் தேதி மற்றும் நேரத்தைத் தேர்ந்தெடுத்து இலவச டெமோ வகுப்பிற்குப் பதிவு செய்யலாம்."
        : "I'd be happy to help you schedule a free demo session! Use the 'Book a Free Demo' option below to pick your preferred course, mode (Online or In-Person at Coimbatore), date, and time window.",
      suggestedAction: "demo",
      recommendedCourses: [],
    };
  }

  if (q.includes("callback") || q.includes("call me") || q.includes("call back") || q.includes("அழைப்பு")) {
    return {
      reply: isTa
        ? "கீழே உள்ள 'Request a Callback' பொத்தானை அழுத்தி உங்கள் பெயர், தொலைபேசி எண் மற்றும் விருப்ப நேரத்தைப் பதிவு செய்யுங்கள். எங்கள் சேர்க்கை குழு உங்களைத் தொடர்பு கொள்ளும்."
        : "Sure! Click 'Request a Callback' below to share your mobile number and preferred callback time, and our admissions team will reach out to you.",
      suggestedAction: "callback",
      recommendedCourses: [],
    };
  }

  if (
    q.includes("address") ||
    q.includes("location") ||
    q.includes("where") ||
    q.includes("coimbatore") ||
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("hours") ||
    q.includes("முகவரி")
  ) {
    return {
      reply: isTa
        ? `ஸ்ரீகரா அகாடமி முகவரி: ${kb.academy.address}\nதொலைபேசி: ${kb.academy.phoneDisplay}\nமின்னஞ்சல்: ${kb.academy.email}\nநேரம்: ${kb.academy.hours}`
        : `You can reach Srikara Academy at:\n• Address: ${kb.academy.address}\n• Phone: ${kb.academy.phoneDisplay}\n• Email: ${kb.academy.email}\n• Operating Hours: ${kb.academy.hours}`,
      suggestedAction: "contact",
      recommendedCourses: [],
    };
  }

  if (q.includes("placement") || q.includes("job") || q.includes("career") || q.includes("வேலை")) {
    return {
      reply: isTa
        ? "ஸ்ரீகரா அகாடமியில் Resume உருவாக்கம், Mock Interviews, LinkedIn வழிகாட்டுதல் மற்றும் Hiring Partners-உடன் நேர்காணல் இணைப்பு உள்ளிட்ட முழுமையான Placement Assistance வழங்கப்படுகிறது."
        : kb.academy.placementNote,
      suggestedAction: "placement",
      recommendedCourses: [],
    };
  }

  if (q.includes("corporate") || q.includes("college") || q.includes("campus") || q.includes("mou")) {
    return {
      reply:
        "We offer customised Corporate Training programmes and College Partnership workshops. You can submit an enquiry under the Corporate Training or College Partnerships category, and our team will coordinate with you.",
      suggestedAction: "enquiry",
      recommendedCourses: [],
    };
  }

  const matched = findMatchingCourses(userText, kb.courses);
  if (matched.length > 0) {
    return {
      reply: isTa
        ? `உங்கள் கேள்விக்குப் பொருத்தமான ${matched.length} பாடநெறிகள் கீழே உள்ளன. முழு விவரங்களைப் பார்க்க 'View Course' அல்லது இலவச டெமோ பதிவு செய்ய 'Book a Free Demo' அழுத்தவும்.`
        : `Here are the matching programmes from our verified Srikara Academy catalogue. You can view the full syllabus, send an enquiry, or book a free demo session:`,
      suggestedAction: "courses",
      recommendedCourses: matched,
    };
  }

  return {
    reply: isTa
      ? "நன்றி! நான் ஸ்ரீகரா அகாடமியின் AI சேர்க்கை உதவியாளர். பாடநெறிகள், இலவச டெமோ, வேலைவாய்ப்பு உதவி அல்லது சேர்க்கை விவரங்களுக்கு கீழே உள்ள விருப்பங்களைத் தேர்ந்தெடுக்கவும் — அல்லது எங்கள் சேர்க்கை குழுவுடன் பேச Callback கோரலாம்."
      : "I'm Srikara AI Assistant (an automated admissions assistant). I can help you explore courses, book a free demo session, request a callback, or send an enquiry. If you need details not listed on our website—such as course fees or batch start deadlines—our admissions team will gladly confirm them for you.",
    suggestedAction: "callback",
    recommendedCourses: [],
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: ChatMessage[];
      lang?: "en" | "ta";
    };

    const userMessage = String(body.message || "").trim();
    if (!userMessage) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const lang: "en" | "ta" =
      body.lang === "ta" || detectTamil(userMessage) ? "ta" : "en";
    const kb = await getKnowledgeBase();
    const matchedCourses = findMatchingCourses(userMessage, kb.courses);

    // Optional configurable LLM provider (OpenAI-compatible)
    const openAiKey = process.env.OPENAI_API_KEY?.trim();
    if (openAiKey) {
      try {
        const catalogueSummary = kb.courses
          .map(
            (c) =>
              `- ${c.title} (${c.categorySlug}${c.duration ? `, Duration: ${c.duration}` : ""}): ${c.shortDescription}`
          )
          .join("\n");

        const systemPrompt = `You are Srikara AI Assistant, an automated virtual admissions assistant for Srikara Academy (Coimbatore, India).
Respond in ${lang === "ta" ? "Tamil (தமிழ்)" : "English"}.
Tone: Friendly, professional, patient, helpful, clear, admissions-focused.
NEVER invent course fees, missing durations, admission deadlines, trainer names, or demo availability.
NEVER promise guaranteed jobs (say we provide placement assistance).
NEVER ask for payment or financial details.
NEVER pretend to be a human admissions employee.
If information is unavailable in the verified knowledge base below, state clearly that the admissions team can confirm it and offer a callback or contact details.

VERIFIED ACADEMY INFO:
- Address: ${kb.academy.address}
- Phone: ${kb.academy.phoneDisplay}
- Email: ${kb.academy.email}
- Hours: ${kb.academy.hours}
- Zoho: ${kb.academy.zohoPartnerNote}
- Placement: ${kb.academy.placementNote}

VERIFIED COURSES:
${catalogueSummary}`;

        const llmRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${openAiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || "gpt-4o-mini",
            temperature: 0.3,
            max_tokens: 380,
            messages: [
              { role: "system", content: systemPrompt },
              ...(body.history ?? []).slice(-6),
              { role: "user", content: userMessage },
            ],
          }),
        });

        if (llmRes.ok) {
          const llmJson = (await llmRes.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const reply = llmJson.choices?.[0]?.message?.content?.trim();
          if (reply) {
            return NextResponse.json({
              reply,
              recommendedCourses: matchedCourses,
              provider: "openai",
            });
          }
        }
      } catch {
        // Gracefully fall back to deterministic KB engine
      }
    }

    const fallback = buildFallbackReply(userMessage, lang, kb);
    return NextResponse.json({
      reply: fallback.reply,
      suggestedAction: fallback.suggestedAction,
      recommendedCourses: fallback.recommendedCourses,
      provider: "srikara-kb",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process chat request." },
      { status: 500 }
    );
  }
}
