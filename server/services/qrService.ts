import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';

/**
 * Generates a QR code image from a URL
 * @param url - The URL to encode in the QR code (e.g., link to audio file)
 * @param fileName - Name for the output PNG file (without extension)
 * @returns Path to the generated QR code PNG file
 */
export async function generateQRCode(
  url: string,
  fileName: string
): Promise<string> {
  try {
    // Create exports directory if it doesn't exist
    const exportsDir = path.join(process.cwd(), 'exports');
    if (!fs.existsSync(exportsDir)) {
      fs.mkdirSync(exportsDir, { recursive: true });
    }

    // Create full file path
    const filePath = path.join(exportsDir, `${fileName}.png`);

    // Generate QR code and save as PNG
    await QRCode.toFile(filePath, url, {
      width: 300, // Size in pixels (300x300)
      margin: 2,  // White border around QR code
      color: {
        dark: '#000000',  // Black QR code
        light: '#FFFFFF'  // White background
      }
    });

    console.log(`✅ QR code generated: ${filePath}`);
    return filePath;

  } catch (error) {
    console.error('❌ Error generating QR code:', error);
    throw new Error(`Failed to generate QR code: ${error}`);
  }
}

/**
 * Generates QR codes for multiple locations
 * @param locations - Array of objects with {url, fileName}
 * @returns Array of paths to generated QR code files
 */
export async function generateMultipleQRCodes(
  locations: Array<{ url: string; fileName: string }>
): Promise<string[]> {
  try {
    const filePaths: string[] = [];

    for (const location of locations) {
      const filePath = await generateQRCode(location.url, location.fileName);
      filePaths.push(filePath);
    }

    console.log(`✅ Generated ${filePaths.length} QR codes`);
    return filePaths;

  } catch (error) {
    console.error('❌ Error generating multiple QR codes:', error);
    throw new Error(`Failed to generate QR codes: ${error}`);
  }
}