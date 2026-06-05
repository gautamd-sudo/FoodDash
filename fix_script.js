const fs = require('fs');
let content = fs.readFileSync('scripts/phase3-validation.js', 'utf8');

content = content.replace(/let data = await res.json\(\);/g, 'let body = await res.json();\n    let data = body.data || body;');
content = content.replace(/data = await res.json\(\);/g, 'body = await res.json();\n    data = body.data || body;');
content = content.replace(/if \(!res.ok\) throw new Error\(`(.*)\$\{JSON.stringify\(data\)\}`\);/g, 'if (!res.ok) throw new Error(`$1${JSON.stringify(body)}`);');

fs.writeFileSync('scripts/phase3-validation.js', content);
