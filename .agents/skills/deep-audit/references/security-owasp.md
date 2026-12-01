# Security

Scope: a client-side Solid web app. It renders user-influenced content (URL params, form input, uploaded files), reads and writes browser storage and cookies, and may call APIs. There is no server code in this repository today. Re-scope this reference when a server, an account system, or an API surface arrives; the OWASP Top 10, API Security Top 10, and ASVS apply then.

## What to look for

- **Cross-site scripting (OWASP A03)**: `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, Solid's `innerHTML` prop, `<Dynamic component={userValue}>`, and `eval` or `new Function`. User or API content must reach the DOM as text, which JSX does by default. Sanitize with a reviewed library when raw HTML is unavoidable.
- **Unsafe URLs**: `href`, `src`, and router `navigate` targets built from input. A `javascript:` or `data:` URL in an `<a>` or `<Link>` runs script. Validate the scheme against an allowlist; check open redirects through a `redirect` or `next` query param.
- **External links**: `target="_blank"` without `rel="noopener noreferrer"` (the `Link` component should set it).
- **Secrets in the bundle**: any `VITE_` value, hardcoded key, or token ships to every visitor. Report location and type only, never the value. A secret scanner over the repository when one is installed.
- **Browser storage**: tokens or personal data in `localStorage`, `sessionStorage`, or a readable cookie. The theme cookie (`theme-preference`) is a preference, not a credential; check it is validated before use (the theme script only accepts `system`, `light`, `dark`). Cookies that carry anything sensitive need `Secure`, `SameSite`, and `HttpOnly` where the server sets them.
- **Style injection**: values passed to Vanilla Extract through `assignInlineVars` or `style` from untrusted input; CSS values built by string concatenation.
- **File input (OWASP A04, A08)**: the file field's `accept`, size, and count limits are client-side hints only. Do not render user file content as HTML; revoke object URLs; never trust the reported MIME type for a security decision.
- **Messaging and embedding**: `postMessage` handlers without an origin check, iframes without `sandbox`, missing `frame-ancestors` or a Content Security Policy where the host allows it. The theme script uses an inline script with an optional `nonce`; a strict CSP must pass that nonce.
- **Logs and error output (OWASP A09)**: no personal data, tokens, or response bodies in `console` output or error messages shown in the UI.
- **Dependencies and supply chain (OWASP A06, A08)**: `pnpm audit` for advisories against the locked versions; pre-release or unmaintained packages; install scripts of new dependencies; the lockfile committed and unchanged without reason.
- **Resource exhaustion from content**: very large files or pasted text, deeply nested data, and pathological regular expressions (ReDoS) on input. Bound the work and the memory each one can take.
- **Access control (OWASP A01)**: hiding a route or a button in the UI is not authorization. If an API exists, the server must enforce access; flag client-only checks as such.

## How to report

For each finding: category (the OWASP ID or the name above), location (`file:line`), a local reproduction (the dev server with a crafted URL, input, or file), impact, severity (scale in `report-template.md`), and the concrete fix. Mask secret values.
