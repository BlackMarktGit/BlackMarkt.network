const fs = require('fs');

const b64 = fs.readFileSync('public/bmn-logo.png').toString('base64');
const dataUri = 'data:image/png;base64,' + b64;

['public/preview-admin.html', 'public/preview-login.html'].forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/<img src="[^"]*" alt="Black Markt Logo"[^>]*>/g, `<img src="${dataUri}" alt="Black Markt Logo" class="h-10 w-auto object-contain shrink-0">`);
  fs.writeFileSync(file, content);
});

console.log('Previews updated with guaranteed data URI');
