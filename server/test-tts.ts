import { generateAudio, generateSample } from './services/ttsService';

async function test() {
  const testText = "Welcome to Central Park! This beautiful urban oasis spans 843 acres in the heart of Manhattan.";
  
  console.log('🎵 Generating test audio...');
  const filePath = await generateAudio(testText, 'test-audio', 'en');
  console.log('✅ Audio saved to:', filePath);
}

test();