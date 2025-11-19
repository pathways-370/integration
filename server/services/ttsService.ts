import 'dotenv/config';
import gTTS from 'gtts';
import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const saveFile = promisify(fs.writeFile);

/**
 * Generates an MP3 audio file from text using Google Translate TTS (free)
 * @param text - The text to convert to speech
 * @param fileName - Name for the output MP3 file (without extension)
 * @param language - Language code (default: 'en' for English)
 * @returns Path to the generated MP3 file
 */
export async function generateAudio(
  text: string,
  fileName: string,
  language: string = 'en'
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      // Create exports directory if it doesn't exist
      const exportsDir = path.join(process.cwd(), 'exports');
      if (!fs.existsSync(exportsDir)) {
        fs.mkdirSync(exportsDir, { recursive: true });
      }

      // Create full file path
      const filePath = path.join(exportsDir, `${fileName}.mp3`);

      // Create gTTS instance
      const gtts = new gTTS(text, language);

      // Save the audio file
      gtts.save(filePath, (err) => {
        if (err) {
          console.error('❌ Error generating audio:', err);
          reject(new Error(`Failed to generate audio: ${err}`));
        } else {
          console.log(`✅ Audio generated: ${filePath}`);
          resolve(filePath);
        }
      });

    } catch (error) {
      console.error('❌ Error generating audio:', error);
      reject(new Error(`Failed to generate audio: ${error}`));
    }
  });
}

/**
 * Generates a short audio sample (first 200 characters) for preview
 * @param text - The full text
 * @param fileName - Name for the sample file
 * @param language - Language code
 * @returns Path to the sample MP3 file
 */
export async function generateSample(
  text: string,
  fileName: string,
  language: string = 'en'
): Promise<string> {
  // Take only first 200 characters for a quick sample
  const sampleText = text.substring(0, 200) + '...';
  
  // Generate audio with '-sample' suffix
  return generateAudio(sampleText, `${fileName}-sample`, language);
}