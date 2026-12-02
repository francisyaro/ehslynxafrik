import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const IGNORED_DIRS = new Set(['.git', '.next', 'node_modules', 'playwright-report', 'test-results', '.vercel', '.data']);

const SECRET_PATTERNS = [
  { name: 'GitHub Personal Access Token', regex: /\bgh[pousr]_[A-Za-z0-9_]{36,255}\b/ },
  { name: 'AWS Access Key ID', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'Private Key Block', regex: /-----BEGIN (RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'Supabase Service Role JWT leaked in NEXT_PUBLIC', regex: /NEXT_PUBLIC_[A-Z0-9_]*SERVICE_ROLE/ },
  { name: 'Slack Token', regex: /\bxox[baprs]-[0-9]{10,13}-[0-9]{10,13}-[a-zA-Z0-9]{24,32}\b/ },
];

const violations = [];

function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath);
    } else if (entry.isFile() && /\.(ts|tsx|js|mjs|json|yml|yaml|sql|md|env\.example)$/i.test(entry.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const pattern of SECRET_PATTERNS) {
        if (pattern.regex.test(content)) {
          violations.push({ file: path.relative(ROOT, fullPath), rule: pattern.name });
        }
      }
    }
  }
}

scanDir(ROOT);

if (violations.length > 0) {
  console.error('❌ Secret / Security Scan FAILED:');
  for (const v of violations) {
    console.error(`  - [${v.rule}] detected in ${v.file}`);
  }
  process.exit(1);
}

console.log('✅ Secret & Security Scan PASSED: No leaked secrets or public service-role exposures found.');
