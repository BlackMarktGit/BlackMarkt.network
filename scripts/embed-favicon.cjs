const fs = require('fs');

const icoB64 = fs.readFileSync('public/favicon-32x32.png').toString('base64');
const dataUri = 'data:image/png;base64,' + icoB64;

['public/preview-admin.html', 'public/preview-login.html'].forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  // Replace favicon links with embedded base64
  content = content.replace(/<link rel="(icon|shortcut icon)"[^>]*>/g, '');
  content = content.replace('</title>', `</title>\n    <link rel="icon" type="image/png" href="${dataUri}">`);
  fs.writeFileSync(file, content);
});

console.log('Favicon embedded as data URI in previews');
