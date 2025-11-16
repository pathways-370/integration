// server/services/aiService.ts

import OpenAI from 'openai';

// Initialize OpenAI - you'll need to set your API key in environment variables
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here'
});

class AIService {
 
  // Generate a description for uploaded resources
  async generateResourceDescription(
    resourceContent: string,
    walkContext: { location: string; themes: string[]; description: string },
    userDescription?: string
  ): Promise<string> {
   
    const prompt = `You are helping create a walking tour in ${walkContext.location}.
Themes: ${walkContext.themes.join(', ')}
Tour Description: ${walkContext.description}

${userDescription ? `User Context: ${userDescription}\n` : ''}

Resource Content:
${resourceContent}

Generate a concise, engaging description (2-3 sentences) of how this resource relates to the walking tour. Focus on key facts and interesting details.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.7
    });

    return response.choices[0].message.content || 'No description generated';
  }

  // Check reliability of resource content
  async checkReliability(content: string): Promise<number> {
   
    const prompt = `Rate the reliability of this content on a scale of 0.0 to 1.0.
Consider: source credibility, factual accuracy, potential bias, and clarity.
Return ONLY a number between 0.0 and 1.0.

Content:
${content.substring(0, 2000)}`; // Limit to first 2000 chars

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 10,
      temperature: 0.3
    });

    const score = parseFloat(response.choices[0].message.content || '0.5');
    return Math.max(0, Math.min(1, score)); // Ensure between 0 and 1
  }

  // Generate tags for resources
  async generateTags(content: string, walkContext: any): Promise<string[]> {
   
    const prompt = `Generate 3-6 relevant noun tags for this content in the context of a walking tour in ${walkContext.location}.
Return ONLY the tags as a comma-separated list (e.g., "fountain, architecture, 1800s").

Content:
${content.substring(0, 1000)}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 50,
      temperature: 0.5
    });

    const tagsString = response.choices[0].message.content || '';
    return tagsString.split(',').map(tag => tag.trim().toLowerCase()).slice(0, 6);
  }

  // Generate blurbs from resources
  async generateBlurbs(
    resources: any[],
    walkContext: any,
    targetWordCount: number
  ): Promise<Array<{ content: string; tags: string[] }>> {
   
    const wordsPerResource = Math.floor(targetWordCount / resources.length);
    const blurbs: Array<{ content: string; tags: string[] }> = [];

    for (const resource of resources) {
      const prompt = `Create an engaging walking tour narration blurb for this resource.

Tour Context:
Location: ${walkContext.location}
Themes: ${walkContext.themes.join(', ')}
Description: ${walkContext.description}

Resource:
${resource.aiDescription || resource.extractedText?.substring(0, 1500)}

EXAMPLES OF GOOD AUDIO TOUR NARRATION:

Example 1:
Example 2:
Example 3:

Requirements:
- Write ${wordsPerResource} words (approximately)
- Conversational, engaging tone
- Tell a story or share interesting facts
- Write as if speaking directly to tour participants
- Don't use phrases like "this document" or "according to"

Return ONLY the blurb text, no extra formatting.`;

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: Math.floor(wordsPerResource * 1.5),
        temperature: 0.8
      });

      const content = response.choices[0].message.content || '';
     
      // Generate tags for this blurb
      const tags = await this.generateTags(content, walkContext);

      blurbs.push({ content, tags });
    }

    return blurbs;
  }

  // Regenerate script with tone/age adjustments
  async regenerateScript(
    currentScript: string,
    developmentalAge: string,
    tone: string,
    customInstructions?: string
  ): Promise<string> {
   
    const ageInstructions = {
      child: 'Use simple language, shorter sentences, and make it fun and easy to understand for children ages 6-12.',
      teen: 'Use engaging language appropriate for teenagers ages 13-17. Be informative but keep it interesting.',
      adult: 'Use sophisticated language appropriate for adults. Be informative and engaging.'
    };

    const toneInstructions = {
      casual: 'Keep the tone friendly, conversational, and relaxed.',
      formal: 'Use a more professional and informative tone.',
      enthusiastic: 'Be energetic, exciting, and passionate about the content!'
    };

    const prompt = `Rewrite this walking tour script with the following requirements:

Developmental Age: ${developmentalAge}
${ageInstructions[developmentalAge as keyof typeof ageInstructions]}

Tone: ${tone}
${toneInstructions[tone as keyof typeof toneInstructions]}

${customInstructions ? `Additional Instructions: ${customInstructions}\n` : ''}

IMPORTANT: Keep the same content and structure, only adjust the language style, vocabulary, and tone.

Original Script:
${currentScript}

Return the rewritten script:`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 4000,
      temperature: 0.7
    });

    return response.choices[0].message.content || currentScript;
  }
}

export default new AIService();