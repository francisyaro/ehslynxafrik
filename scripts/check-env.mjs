import fs from 'node:fs';
import path from 'node:path';

const envExamplePath = path.join(process.cwd(), '.env.example');
if (!fs.existsSync(envExamplePath)) {
  console.error('❌ .env.example is missing!');
  process.exit(1);
}

const content = fs.readFileSync(envExamplePath, 'utf8');
const requiredKeys = [
  'NEXT_PUBLIC_APP_ENV',
  'NEXT_PUBLIC_APP_URL',
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'SESSION_SECRET',
  'NEXT_PUBLIC_WHATSAPP_BF',
  'NEXT_PUBLIC_WHATSAPP_INT',
  'NEXT_PUBLIC_CONTACT_EMAIL',
  'PAYMENT_PROVIDER_MODE',
];

const missing = requiredKeys.filter((k) => !content.includes(`${k}=`));
if (missing.length > 0) {
  console.error('❌ Missing required keys in .env.example:', missing.join(', '));
  process.exit(1);
}

if (/NEXT_PUBLIC_.*SERVICE_ROLE/i.test(content)) {
  console.error('❌ Security violation: SERVICE_ROLE key must never be prefixed with NEXT_PUBLIC_');
  process.exit(1);
}

console.log('✅ Environment specification check PASSED (.env.example is complete and isolated).');
