const fs = require('fs');
let content = fs.readFileSync('components/home/hero.tsx', 'utf8');
content = content.replace(/type: 'spring'/g, "type: 'spring' as const");
fs.writeFileSync('components/home/hero.tsx', content);
