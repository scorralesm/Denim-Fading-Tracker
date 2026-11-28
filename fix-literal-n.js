const fs = require('fs');
const path = require('path');

const pages = [
  'src/app/page.tsx',
  'src/app/login/page.tsx',
  'src/app/register/page.tsx',
  'src/app/garments/page.tsx',
  'src/app/market/page.tsx',
  'src/app/report/page.tsx',
  'src/app/privacy/page.tsx',
];

for (const p of pages) {
  let content = fs.readFileSync(p, 'utf8');
  
  // Reemplazar \n literal (backslash seguido de n) por nueva línea real
  content = content.replace(/\\n/g, '\n');
  
  // Eliminar líneas que son solo <Navbar />
  content = content.replace(/\n\s*<Navbar \/>\n/g, '\n');
  
  // Eliminar líneas que son solo <>
  content = content.replace(/\n\s*<>\n/g, '\n');
  
  // Eliminar líneas que son solo </>
  content = content.replace(/\n\s*<\/>\n/g, '\n');
  
  // Eliminar import de Navbar si existe
  content = content.replace(/\nimport \{ Navbar \} from ['"]@\/components\/navbar['"];/g, '');
  
  fs.writeFileSync(p, content);
  console.log('Fixed:', p);
}
console.log('Done');
