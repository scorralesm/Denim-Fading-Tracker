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
  
  // El patrón problemático es: return (\n    <JSX>\n\n  }
  // Necesitamos cerrar con ); en lugar de }
  
  // Buscar el patrón: línea con solo  } (dos espacios y llave) al final del archivo
  // Reemplazar por:  );
  content = content.replace(/\n  \}\n?$/, '\n  );\n');
  
  fs.writeFileSync(p, content);
  console.log('Fixed return:', p);
}
console.log('Done');
