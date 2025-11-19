import { generateQRCode, generateMultipleQRCodes } from './services/qrService';

async function test() {
  console.log('📱 Testing QR code generation...');
  
  // Test 1: Single QR code
  const audioUrl = 'https://yourapp.com/audio/location1.mp3';
  const qrPath = await generateQRCode(audioUrl, 'location1-qr');
  console.log('✅ QR code saved to:', qrPath);
  
  // Test 2: Multiple QR codes
  const locations = [
    { url: 'https://yourapp.com/audio/location1.mp3', fileName: 'qr-location1' },
    { url: 'https://yourapp.com/audio/location2.mp3', fileName: 'qr-location2' },
    { url: 'https://yourapp.com/audio/location3.mp3', fileName: 'qr-location3' },
  ];
  
  const qrPaths = await generateMultipleQRCodes(locations);
  console.log('✅ All QR codes generated:', qrPaths);
}

test();