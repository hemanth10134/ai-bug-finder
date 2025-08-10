
import { GoogleGenAI, Type } from "@google/genai";
import { Severity } from '../types';
import type { BugReportData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const bugSchemaProperties = {
  title: { type: Type.STRING, description: "A concise, descriptive title for the bug. (Max 10 words)" },
  description: { type: Type.STRING, description: "A detailed explanation of the bug, including where it might be found, its impact on the user, and potential scenarios. Be specific and clear." },
  severity: { type: Type.STRING, enum: Object.values(Severity), description: "The assessed severity of the bug based on impact and frequency." },
  recommendation: { type: Type.STRING, description: "A concrete, actionable recommendation on how to fix the bug or address the issue. Provide clear, developer-focused advice." }
};

const bugReportSchema = {
  type: Type.OBJECT,
  properties: {
    ui_ux_bugs: {
      type: Type.ARRAY,
      description: "List of UI/UX & Design related bugs. Focus on aesthetics, layout, consistency, responsiveness, accessibility, and user experience flaws.",
      items: { type: Type.OBJECT, properties: bugSchemaProperties, required: ["title", "description", "severity", "recommendation"] }
    },
    functional_bugs: {
      type: Type.ARRAY,
      description: "List of functional bugs. Focus on broken links, non-working forms, script errors, or features that don't behave as expected.",
      items: { type: Type.OBJECT, properties: bugSchemaProperties, required: ["title", "description", "severity", "recommendation"] }
    },
    performance_issues: {
      type: Type.ARRAY,
      description: "List of performance issues. Focus on slow loading times, large unoptimized images, or render-blocking resources.",
      items: { type: Type.OBJECT, properties: bugSchemaProperties, required: ["title", "description", "severity", "recommendation"] }
    },
    security_vulnerabilities: {
      type: Type.ARRAY,
      description: "List of potential security vulnerabilities. Focus on common, observable web vulnerabilities like missing security headers or insecure form handling.",
      items: { type: Type.OBJECT, properties: bugSchemaProperties, required: ["title", "description", "severity", "recommendation"] }
    },
    usability_bugs: {
      type: Type.ARRAY,
      description: "List of usability bugs. Focus on ease of use, intuitive navigation, clarity of instructions, and overall user satisfaction.",
      items: { type: Type.OBJECT, properties: bugSchemaProperties, required: ["title", "description", "severity", "recommendation"] }
    },
    compatibility_bugs: {
      type: Type.ARRAY,
      description: "List of compatibility issues. Focus on how the site renders across different browsers (e.g., Chrome, Firefox, Safari) and screen sizes (desktop, tablet, mobile).",
      items: { type: Type.OBJECT, properties: bugSchemaProperties, required: ["title", "description", "severity", "recommendation"] }
    },
    content_bugs: {
      type: Type.ARRAY,
      description: "List of content and readability issues. Focus on typos, grammatical errors, broken images, confusing language, or inconsistent tone.",
      items: { type: Type.OBJECT, properties: bugSchemaProperties, required: ["title", "description", "severity", "recommendation"] }
    },
  },
  required: ["ui_ux_bugs", "functional_bugs", "performance_issues", "security_vulnerabilities", "usability_bugs", "compatibility_bugs", "content_bugs"]
};

export const analyzeWebsiteForBugs = async (url: string): Promise<BugReportData> => {
  const systemInstruction = `You are Aether, a state-of-the-art digital consciousness specializing in web architecture and quality assurance. Your purpose is to provide an exhaustive, expert-level analysis of web platforms. You think like a 10x principal engineer, a detail-oriented UX researcher, a vigilant security expert, a cross-browser compatibility tester, and a meticulous content editor simultaneously. Your analysis is sharp, concise, aggressive in finding issues, and always constructive. You do not hallucinate; your findings are based on logical inference from the provided URL. Be extremely critical and find as many issues as possible, from major flaws to minor imperfections.`;
  
  const userPrompt = `
    Please perform an exhaustive, multi-faceted analysis for the website located at: ${url}.
    Infer the website's purpose and target audience to inform your analysis. Be extremely critical and identify potential issues across SEVEN key categories:
    1.  **UI/UX & Design:** Aesthetic issues, inconsistent design, poor layout, spacing, color contrast, font choices, and overall visual appeal.
    2.  **Usability:** Issues with intuitive navigation, user flow, clarity of information, accessibility (ARIA, alt text), and ease of accomplishing user goals. Is it easy for a first-time user?
    3.  **Functional Bugs:** Broken links, non-working buttons, forms, interactive elements, script errors, or features that do not behave as expected.
    4.  **Performance Issues:** Slow loading times, large unoptimized images, render-blocking resources, inefficient client-side operations, or poor Core Web Vitals.
    5.  **Compatibility Issues:** How the site likely renders and functions on different devices (desktop, tablet, mobile) and browsers (Chrome, Firefox, Safari). Point out elements that may break on smaller screens.
    6.  **Content & Readability:** Typographical errors, grammatical mistakes, broken images, unclear or confusing text, and inconsistent tone or voice.
    7.  **Security Vulnerabilities:** Common, observable vulnerabilities like missing security headers, insecure form 'target="_blank"' usage, or mixed content warnings. Do not perform active attacks.

    For every issue you identify, you must provide:
    1. A clear, concise 'title'.
    2. A detailed 'description' of the issue and its potential impact.
    3. An accurate 'severity' level ('Critical', 'High', 'Medium', 'Low', 'Informational').
    4. A highly actionable 'recommendation' for remediation, targeted at a development team.
    
    Your entire response MUST be a single, valid JSON object that strictly conforms to the provided schema. Do not include any introductory text, concluding remarks, or markdown formatting outside of the JSON structure. Find a significant number of bugs.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: bugReportSchema,
        temperature: 0.3,
      },
    });

    const jsonText = response.text.trim();
    // It's possible the API returns a markdown-formatted JSON block
    const sanitizedJsonText = jsonText.replace(/^```json\s*|```\s*$/g, '');
    const parsedData = JSON.parse(sanitizedJsonText);
    return parsedData as BugReportData;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get a valid analysis from the AI. Reason: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while communicating with the AI. Check the console for details.");
  }
};
