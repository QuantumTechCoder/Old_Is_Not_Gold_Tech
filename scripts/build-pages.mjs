import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing build output: ${src}`);
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

copyDir(path.join(root, 'apps', 'landing', 'dist'), distDir);
copyDir(path.join(root, 'apps', 'gallery', 'out'), path.join(distDir, 'gallery'));
copyDir(path.join(root, 'apps', 'sims', 'dist'), path.join(distDir, 'sim'));

// Pre-render static entrypoints for each simulation route so Cloudflare Pages
// serves the Vue app directly without falling back to root /index.html.
const simIndex = path.join(distDir, 'sim', 'index.html');
const simRoutes = [
  'password-leak',
  'age-email-fail',
  'identity-roulette',
  'sisyphean-password',
  'catch22-otp',
  'plaintext-reminder',
  'impossible-unsubscribe',
  'y2k-phone-slider',
];
for (const slug of simRoutes) {
  const routeDir = path.join(distDir, 'sim', slug);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.copyFileSync(simIndex, path.join(routeDir, 'index.html'));
}

fs.writeFileSync(path.join(distDir, '_redirects'), '/sim/* /sim/index.html 200\n', 'utf8');

console.log('✓ Assembled unified Cloudflare Pages static bundle in dist/');
