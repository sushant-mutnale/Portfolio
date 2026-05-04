const fs = require('fs');
const path = require('path');

const dir = 'd:/portfolio/new_one/public/images/';
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (file.endsWith('.svg')) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    // remove existing width/height if present
    content = content.replace(/width="[^"]*"/g, '');
    content = content.replace(/height="[^"]*"/g, '');
    
    // add width="512" height="512"
    content = content.replace('<svg ', '<svg width="512" height="512" ');
    
    fs.writeFileSync(path.join(dir, file), content);
    console.log('Processed ' + file);
  }
});
