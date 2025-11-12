import fs from 'fs';

// Read the CSV file (replace 'data.csv' with your filename)
const csvFilePath = 'data.csv';

// Read the file contents as text
const data = fs.readFileSync(csvFilePath, 'utf8');

// Split the file into lines
const rows = data.split('\n');

// Loop through each row
rows.forEach((row, index) => {
  // Skip empty rows
  if (!row.trim()) return;

  // Split each row into columns (by comma)
  const cols = row.split(',');

  const imagePath = cols[0];
  const userText = cols[1];
});
