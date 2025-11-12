import OpenAI from "openai";

const openai = new OpenAI();

// const inputText = "what is the location of this building in NYC? What the historical significance of this building? how old is this building? what is the cultural significance of this building? where is this building located? Answer in ordered list."

const query = "Describe this image briefly."
const inputFile = "https://raw.githubusercontent.com/mn3817/project-images/refs/heads/main/researchFile.pdf"

import fs from 'fs';

// Read the CSV file (replace 'data.csv' with your filename)
const csvFilePath = 'data.csv';

// Read the file contents as text
const data = fs.readFileSync(csvFilePath, 'utf8');

// Split the file into lines
const rows = data.split('\n');


(async () => {
  // Loop through each row
  for (const row of rows) {
    if (!row.trim()) continue;

    const cols = row.split(',');
    const inputImage = String(cols[0]);
    const userText = String(cols[1]);

    const inputText = "This is information from a user about the image: " + userText; // ← remove or define `query`

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: [{
        role: "user",
        content: [
          { type: "input_text", text: inputText },
          { type: "input_image", image_url: inputImage },
          { type: "input_file", file_url: inputFile } // ← make sure inputFile is defined
        ],
      }],
    });

    console.log(response.output_text);
  }
})();





// - Convert CSV file to a list 
// - Input text is user input + query (inputText = userText + query)
// - Pick items from a list
// - Have my function loop through the list 





