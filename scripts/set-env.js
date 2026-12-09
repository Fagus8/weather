// Cloudflare-ის build-ისთვის: ქმნის src/environments/environment.ts-ს environment.example.ts-დან.
// API key მოდის build-ის ცვლადიდან OPENWEATHER_API_KEY (Cloudflare → Settings → Builds → Variables and secrets).
// თუ environment.ts უკვე არსებობს (შენს კომპიუტერზე), არაფერს ცვლის.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'src', 'environments');
const target = path.join(dir, 'environment.ts');
const example = path.join(dir, 'environment.example.ts');

if (fs.existsSync(target)) {
  console.log('environment.ts already exists, skipping');
  process.exit(0);
}

const key = process.env.OPENWEATHER_API_KEY;
if (!key) {
  console.error('OPENWEATHER_API_KEY is not set. Add it in Cloudflare → Settings → Builds → Variables and secrets.');
  process.exit(1);
}

const content = fs
  .readFileSync(example, 'utf8')
  .replace("'YOUR_API_KEY'", JSON.stringify(key).replace(/"/g, "'"));
fs.writeFileSync(target, content);
console.log('environment.ts created from environment.example.ts');
