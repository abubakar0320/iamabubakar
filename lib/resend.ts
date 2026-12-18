import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY;

// Do not construct Resend without a key: its constructor throws
// "Missing API key", which fails the whole build (e.g. preview
// deployments without RESEND_API_KEY). Callers must null-check.
export const resend =
  apiKey && apiKey !== 're_your_api_key_here' ? new Resend(apiKey) : null;
