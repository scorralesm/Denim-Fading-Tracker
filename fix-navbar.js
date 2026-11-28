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
  
  // Patrón: <Navbar />\n    <elemento...
  // Necesitamos envolver <Navbar /> y todo lo que sigue hasta el cierre del return en un <>
  
  // Reemplazar: <Navbar />\n    < con <>
  //   <Navbar />
  //     <
  content = content.replace(
    /(<Navbar \/>)\n(\s*)</g,
    '<>\\n$1\\n$2<'
  );
  
  // Ahora necesitamos cerrar el fragmento antes del cierre del return
  // Buscar el patrón del cierre del return: );\n  };
  // Reemplazar con: </>\n  );\n  };
  
  content = content.replace(
    /\);(\s*\}\s*;?\s*$)/m,
    '</>\\n$1'
  );
  
  fs.writeFileSync(p, content);
  console.log('Fixed:', p);
}
console.log('Done');
