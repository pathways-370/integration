// 1. Load all our tools
import 'dotenv/config'; // Loads your .env file
import express from 'express'; // The server framework
import path from 'path'; // A built-in tool for file paths

// --- CHANGED: Import Google's library ---
import { GoogleGenerativeAI } from '@google/generative-ai';

// 2. Initialize everything
const app = express();
const port = 3000;

// --- CHANGED: Initialize the Gemini client ---
// It finds the GEMINI_API_KEY in your .env file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// 3. Configure the server (this is the same)
app.use(express.json());
app.use(express.static('.'));

// --- 4. This is your API Endpoint ---
// The logic inside is now for Gemini
app.post('/api/generate', async (req, res) => {
  console.log("Request received at /api/generate...");
  
  try {
    const { locations, style } = req.body;

    if (!locations || !style) {
      return res.status(400).json({ error: 'Missing "locations" or "style" in request body' });
    }

    // --- CHANGED: We build one single prompt for Gemini ---
    const systemInstruction = `You are an audio walk transcript generator for a guided walking tour.
    You will be given a list of locations, each with its own content and instructions.
    Your job is to weave all this information into a single, cohesive narrative transcript.
    At the end of each section, give clear instructions on how to get to the next location.
    The transcript MUST be written in the following style: ${style}.
    `;
    
    let formattedLocations = "";
    locations.forEach((loc, index) => {
      const locationContent = loc.locationSpecificContents.map(block => `- ${block}`).join('\n') || 'N/A';
      const generatedContent = loc.contentBlocks.map(block => `- ${block}`).join('\n') || 'N/A';
      
      formattedLocations += `
## Location ${index + 1}: ${loc.title || 'Untitled Location'}
**Location-Specific Content:**
${locationContent}
**Generated Content:**
${generatedContent}
**Instructions:**
${loc.instructions || 'N/A'}
\n---
`;
    });

    // Combine the system instruction and the user prompt into one
    const fullPrompt = `
      ${systemInstruction}

      Please generate a transcript based on the following tour data:
      ${formattedLocations}
    `;

    // --- CHANGED: Call the Gemini API ---
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    
    // --- CHANGED: Get the response text ---
    const responseText = response.text();

    // Send the response back to the front-end
    res.status(200).json({ transcript: responseText });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate transcript", details: error.message });
  }
});

// --- 5. Start the server (this is the same) ---
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log("Visit http://localhost:3000 in your browser to test.");
});

