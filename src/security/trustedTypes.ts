/**
 * Trusted Types policy. The CSP has `require-trusted-types-for 'script'`, so
 * the browser refuses to turn plain strings into HTML, script text or script
 * URLs. The app never needs HTML or script strings. The only script URL it
 * needs is the service worker, so this `default` policy approves same-origin
 * `.js` URLs and nothing else. (CSP `trusted-types default` stops any other
 * policy from being created.)
 */
interface TrustedTypesLike {
  createPolicy: (name: string, rules: { createScriptURL: (url: string) => string }) => unknown;
}

export function isAllowedScriptUrl(url: string, base: string): boolean {
  try {
    const u = new URL(url, base);
    return u.origin === new URL(base).origin && u.pathname.endsWith('.js') && !u.username && !u.password;
  } catch {
    return false;
  }
}

export function installTrustedTypesPolicy(): void {
  const tt = (globalThis as { trustedTypes?: TrustedTypesLike }).trustedTypes;
  if (!tt) return;
  tt.createPolicy('default', {
    createScriptURL: (url) => {
      if (isAllowedScriptUrl(url, location.href)) return url;
      throw new TypeError(`Blocked script URL: ${url}`);
    },
  });
}
