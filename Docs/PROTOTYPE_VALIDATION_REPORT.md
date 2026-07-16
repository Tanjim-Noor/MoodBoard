# MoodBoard V2.1 Prototype Validation Report

Validated: 2026-07-16  
Branch: `prototype/moodboard-v2-1-pwa`  
Snapshot: `content/snapshots/2026-07-16`

## Result

The static-first MoodBoard prototype builds as an installable React PWA and a Sites-compatible worker bundle. Mosaic, Reader, Topics, Saved, Profile, source methodology, offline, and not-found routes are functional. The current frozen edition contains 36 original story syntheses across 9 topics, backed by 36 retained source records.

## Automated checks

| Check | Result |
| --- | --- |
| Content validation | Pass: 36 stories, 9 topics, 36 sources, 1 edition, 0 corrections |
| Unit/component tests | Pass: 9/9 |
| Playwright end-to-end | Pass: 15/15 |
| Axe route scans | Pass: 8/8 routes, zero reported violations |
| Responsive captures | Pass: 360 × 800, 390 × 844, 430 × 932 |
| TypeScript | Pass |
| ESLint | Pass with zero warnings |
| Prettier | Pass |
| Production build | Pass |

End-to-end coverage includes category switching, direct Reader entry, save/remove state, clipboard share fallback, source jumps, safe external-link attributes, exact click-time Mosaic scroll restoration, Saved reload persistence, offline Reader and Saved reloads, topic search/follow, local profile settings, keyboard focus, large text, narrow reflow, and route accessibility scans.

## PWA and performance findings

- Workbox emits a generated service worker with 61 same-origin precache entries totalling about 3.30 MiB.
- The edition, original local illustrations, app icons, manifest, offline route, fonts, CSS, and JavaScript are available without a network after first load.
- External publisher pages are deliberately excluded from the cache.
- Production client JavaScript is about 449.86 kB raw / 134.07 kB gzip; CSS is about 30.58 kB raw / 6.72 kB gzip.
- The Sites worker bundle is about 0.33 kB and implements URL-preserving SPA navigation fallback.
- No Lighthouse run is claimed. Bundle inspection, narrow-width rendering, image derivatives, lazy loading, and offline behavior were verified instead.

## Visual comparison

Compared the canonical `Mosaic View V2.1.png` and `Reader View V2.1.png` with the generated 390 × 844 captures.

Fidelity retained:

1. Warm paper palette, dark ink, cobalt emphasis, and quiet folio rules.
2. Display-serif headlines paired with compact sans-serif metadata.
3. A dominant blue topic opener and a finite set of four numbered story modules.
4. Maximum two-column desktop composition with a readable one-column mobile reflow.
5. Reader-specific quiet header with back, save, share, and options controls and no bottom navigation.
6. Long-form single-column reading rhythm with evidence, uncertainty, and next-step inserts.
7. High-contrast source transparency and correction-history sections at the end of the Reader.

Intentional deviations:

- Project-owned geometric editorial plates replace the reference photography and collage imagery so production assets remain reusable and auditable.
- The prototype contains a larger verified edition than the example screenshots, so page length and supporting-topic count differ.
- Device chrome, portrait frames, decorative tape, and photorealistic paper texture are not reproduced; responsive content and readable text take priority.
- Mosaic disagreement content appears with the expanded topic before the story modules to preserve semantic flow on narrow screens.

Generated captures are in `artifacts/visual/`.

## Accessibility findings

- Automated axe scans pass on Mosaic, Reader, Topics, Saved, Profile, source methodology, offline, and not-found routes.
- Skip links, semantic headings, labelled navigation, pressed states, focus styles, readable source roles, and reduced-motion rules are present.
- Large-text and narrow-width tests confirm content reflows without horizontal overflow.
- One lavender story tile initially missed WCAG AA contrast at 4.23:1; its secondary copy now uses the primary ink token and passes.

Remaining manual checks:

- VoiceOver and TalkBack gesture order on physical devices.
- Browser-native 200% zoom across Safari, Firefox, and Windows high-contrast mode.
- Real install prompts and standalone launch behavior on iOS and Android.
- Forced-colour presentation and long-session keyboard review outside automated Chromium.

## Content and licensing

- Story bodies are original MoodBoard synthesis; full publisher articles are not stored.
- Each story retains source metadata and direct source links.
- All production illustrations are project-owned SVGs with documented provenance and generated AVIF/WebP derivatives.
- The supplied reference screenshots remain design references only and are excluded from production assets because reusable rights were not established.

## Known limitations

- Content is a frozen validation snapshot; there is no live feed, CMS, account, database, or automatic publishing.
- Saved stories, follows, category, reading scale, and motion preference are browser-local only.
- Share behavior depends on the Web Share API or clipboard permission.
- Publisher links still require connectivity and may later move or change.
- The update-ready notification is implemented, but forcing a newer deployed service worker was not part of the local automated run; the offline-ready notification was verified in the production preview.

## Sites acceptance

Published at `https://moodboard-editorial-folio.noor-tanjim2000.chatgpt.site` with public access.

- Anonymous root, Reader, Topics, Saved, Profile, source methodology, and offline routes return 200 and preserve their direct paths.
- All seven routes render their expected headings at 390 × 844 with no horizontal overflow.
- Manifest and service-worker files return 200 with appropriate content types.
- The production service worker reaches ready state and controls the page.
- Reader source links retain HTTPS URLs, `_blank`, and `noopener noreferrer`.

## V2.1 protected reference validation

The `codex/v2-1-visual-parity` branch adds protected Mosaic and Reader routes without replacing the production experience.

| Check | Reference result |
| --- | --- |
| Content validation | Pass: 36 production stories plus 6 reference stories and 7 local reference images |
| Unit/component tests | Pass: 11/11 |
| Playwright end-to-end | Pass: 28/28 after final 430px visual coverage |
| Axe route scans | Pass on production routes plus both V2.1 reference routes |
| Responsive reflow | Pass at 320, 360, 375, 390, 412, 430, and 768px widths |
| Visual captures | Mosaic and Reader top/full-page evidence at 360, 390, and 430px widths |
| TypeScript and ESLint | Pass |
| Frozen snapshot | Verified byte-unchanged against the pre-implementation hash ledger |

The final build precaches 89 same-origin entries totalling about 5.58 MiB. Client JavaScript is 501.48 kB raw / 148.29 kB gzip and CSS is 48.52 kB raw / 10.08 kB gzip. Vite reports the client chunk above its 500 kB advisory threshold; route-level splitting is a documented performance refinement, not a functional or accessibility blocker for the protected review build.

Production promotion remains intentionally blocked. Manual physical-device screen-reader, native cross-browser 200% zoom, forced-colour, and install-prompt checks remain release gates. See the V2.1 parity reviews and migration notes in `Docs/`.
