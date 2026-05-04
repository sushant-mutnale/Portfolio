import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = 'd:/portfolio/new_one/public/images/';
const files = fs.readdirSync(dir);

async function convert() {
  for (const file of files) {
    if (file.endsWith('.svg')) {
      const svgPath = path.join(dir, file);
      const pngPath = path.join(dir, file.replace('.svg', '.png'));
      
      try {
        await sharp(svgPath)
          // Resize the logo to be smaller (e.g., 300x300)
          .resize(300, 300, { 
            fit: 'contain', 
            background: { r: 255, g: 255, b: 255, alpha: 1 } 
          })
          // Add white padding around it to make it 512x512
          .extend({
            top: 106,
            bottom: 106,
            left: 106,
            right: 106,
            background: { r: 255, g: 255, b: 255, alpha: 1 }
          })
          .flatten({ background: { r: 255, g: 255, b: 255 } })
          .png()
          .toFile(pngPath);
        console.log(`Converted and padded ${file} to PNG`);
      } catch (err) {
        console.error(`Failed to convert ${file}:`, err);
      }
    }
  }
}

convert();
