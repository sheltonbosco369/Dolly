// Uses the Google Apps Script Web App URL from the user's reference sites.
// Can be overridden by setting VITE_SHEET_API_URL in the environment.
const DEFAULT_SHEET_API_URL =
  'https://script.google.com/macros/s/AKfycbyiOglGC6PiOuX1_ylD1oc1NO6YFMm2kmvOzs0Mmt7clTxh4O0_j6NEtBD273JkXTUrLA/exec';

export const SHEET_API_URL =
  (import.meta.env.VITE_SHEET_API_URL as string | undefined)?.trim() ||
  DEFAULT_SHEET_API_URL;

export interface SignupPayload {
  name: string;
  email: string;
  phone: string;
}

export interface ResponsePayload {
  name: string;
  option: string;
}

function postToSheet(payload: Record<string, string>): Promise<void> {
  if (!SHEET_API_URL) {
    return Promise.resolve();
  }

  const request = fetch(SHEET_API_URL, {
    method: 'POST',
    mode: 'no-cors',
    redirect: 'follow',
    keepalive: true,
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  })
    .then(() => undefined)
    .catch((err) => {
      console.error('Sheet logging error:', err);
    });

  // Guard against hanging transitions if the endpoint is slow or unreachable
  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, 4000);
  });

  return Promise.race([request, timeout]);
}

export function logSignupToSheet(data: SignupPayload): Promise<void> {
  return postToSheet({
    site: 'Maria Anthony',
    type: 'signup',
    name: data.name,
    email: data.email,
    phone: data.phone,
  });
}

export function logResponseToSheet(data: ResponsePayload): Promise<void> {
  return postToSheet({
    site: 'Maria Anthony',
    type: 'response',
    name: data.name,
    option: data.option,
  });
}
