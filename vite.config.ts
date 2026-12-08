import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function assertPublicKey(key = '') {
  const payload = key.split('.')[1];
  const role = key.startsWith('eyJ') && payload ? JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))).role : undefined;
  if (key.startsWith('sb_secret_') || role === 'service_role') {
    throw new Error('VITE_SUPABASE_ANON_KEY debe contener una clave pública de Supabase.');
  }
}

export default defineConfig(({ mode }) => {
  const { VITE_SUPABASE_URL: supabaseUrl, VITE_SUPABASE_ANON_KEY: key } = loadEnv(mode, '.', 'VITE_');
  assertPublicKey(key);
  const backend = supabaseUrl ? new URL(supabaseUrl) : null;
  const connect = backend && ['https:', 'http:'].includes(backend.protocol) ? ` ${backend.origin}` : '';
  const policy = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    `connect-src 'self'${connect}`,
    "base-uri 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "form-action 'none'",
  ].join('; ');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'archive-content-security-policy',
        apply: 'build',
        transformIndexHtml: () => [{
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
          injectTo: 'head-prepend',
        }],
      },
    ],
    preview: {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    },
  };
});
