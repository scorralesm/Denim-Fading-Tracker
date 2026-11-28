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
  
  // Agregar import si no existe
  if (!content.includes('from "@/components/navbar"')) {
    content = content.replace(
      /^(import .*from ["'].*["'];)/m,
      (match) => match + "\nimport { Navbar } from '@/components/navbar';"
    );
  }
  
  // Si ya tiene <Navbar />, saltar
  if (content.includes('<Navbar />')) {
    console.log('Skipping (already has Navbar):', p);
    continue;
  }
  
  // Envolver el return en <>...</> y agregar <Navbar /> al inicio
  // Patrón: return (\n    <JSX...\n  );
  content = content.replace(
    /return \(\n((.|\n)*?)\n  \}\);/,
    (match, inner) => {
      // Indentar todo el contenido interior con 2 espacios más
      const indented = inner.replace(/^(?!$)/gm, '  ');
      return 'return (\n    <>\\n      <Navbar />\\n' + indented + '    </>\\n  );';
    }
  );
  
  fs.writeFileSync(p, content);
  console.log('Updated:', p);
}
console.log('Done');
