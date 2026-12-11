// GET /cloister/download → 302 to Cloister on the Mac App Store.
//
// Cloister is distributed only through the Mac App Store (1.2.0+). The
// landing's download button and older links (release notes, the last DMG
// build's "moved to the App Store" card, Homebrew caveats) point here, so the
// store listing is the one place to change if it ever moves.

export const APP_STORE_URL = 'https://apps.apple.com/app/id6844333053';

export const onRequestGet = handle;
export const onRequestHead = handle;

export function handle() {
  return new Response(null, {
    status: 302,
    headers: { Location: APP_STORE_URL, 'Cache-Control': 'public, max-age=3600' },
  });
}
