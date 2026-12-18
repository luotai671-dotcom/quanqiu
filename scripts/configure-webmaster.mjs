import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opts = {};
for (let i = 0; i < args.length; i++) {
  const key = args[i];
  const val = args[i + 1];
  if (key.startsWith('--') && val && !val.startsWith('--')) {
    opts[key.slice(2)] = val.trim();
    i++;
  }
}

const sitePath = path.resolve('src/data/site.json');
const publicDir = path.resolve('public');
const site = JSON.parse(fs.readFileSync(sitePath, 'utf-8'));

site.searchVerification = {
  googleSiteVerification: site.searchVerification?.googleSiteVerification || '',
  googleHtmlVerificationFile: site.searchVerification?.googleHtmlVerificationFile || '',
  bingSiteVerification: site.searchVerification?.bingSiteVerification || '',
  bingIndexNowKey: site.searchVerification?.bingIndexNowKey || ''
};

let updated = false;

if (opts['google-meta']) {
  site.searchVerification.googleSiteVerification = opts['google-meta'];
  updated = true;
  console.log('Updated googleSiteVerification in src/data/site.json');
}

if (opts['google-html']) {
  const filename = opts['google-html'];
  if (!/^google[a-zA-Z0-9_-]+\.html$/.test(filename)) {
    console.error('Invalid Google HTML verification filename. Expected format: google<token>.html');
    process.exit(1);
  }
  site.searchVerification.googleHtmlVerificationFile = filename;
  fs.writeFileSync(path.join(publicDir, filename), `google-site-verification: ${filename}\n`, 'utf-8');
  updated = true;
  console.log(`Generated public/${filename} and recorded in src/data/site.json`);
}

if (opts['bing-meta']) {
  const token = opts['bing-meta'];
  site.searchVerification.bingSiteVerification = token;
  const bingXml = `<?xml version="1.0"?>\n<users>\n\t<user>${token}</user>\n</users>\n`;
  fs.writeFileSync(path.join(publicDir, 'BingSiteAuth.xml'), bingXml, 'utf-8');
  updated = true;
  console.log('Updated bingSiteVerification in src/data/site.json and public/BingSiteAuth.xml');
}

if (opts['indexnow']) {
  const key = opts['indexnow'];
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    console.error('Invalid IndexNow key format.');
    process.exit(1);
  }
  site.searchVerification.bingIndexNowKey = key;
  fs.writeFileSync(path.join(publicDir, `${key}.txt`), `${key}\n`, 'utf-8');
  updated = true;
  console.log(`Generated public/${key}.txt and recorded bingIndexNowKey in src/data/site.json`);
}

if (!updated) {
  console.log('Usage: npm run setup:webmaster -- [--google-meta TOKEN] [--google-html googleXXXX.html] [--bing-meta TOKEN] [--indexnow KEY]');
  console.log('Current searchVerification:', JSON.stringify(site.searchVerification, null, 2));
} else {
  fs.writeFileSync(sitePath, JSON.stringify(site, null, 2) + '\n', 'utf-8');
  console.log('Run `npm run build` to propagate verification meta tags and files into dist/.');
}
