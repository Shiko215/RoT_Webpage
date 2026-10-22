# Website analytics

The five localized homepages load `/assets/config.js`, `/assets/analytics.js`, and `/assets/site.js` in that order. The website remains fully readable without JavaScript.

## Enable GA4

The owner supplied `G-F03SVXP43T`, configured in `assets/config.js`. No Google Analytics script loads and no events are sent with an empty or invalid ID. The Measurement ID is public configuration, not a server secret.

CookieYes client `5011bdef3dc014ab806f6f0d` manages consent. Analytics loads only when its analytics category is accepted. The integration handles initial/returning consent with `getCkyConsent()` and `cookieyes_banner_loaded`, and subsequent changes with `cookieyes_consent_update`. The footer button uses CookieYes’s `cky-banner-element` class to reopen preferences. No second consent dialog or local consent store is used. Declining disables collection. The site disables Google signals and ad personalization. CookieYes banner text, supported domains and language behavior remain managed by the owner’s CookieYes dashboard.

## Events

| Event | Trigger | Parameters |
| --- | --- | --- |
| `page_view` | A localized homepage loads after analytics consent | Sanitized page URL (origin and pathname only) |
| `itch_click` | Hero or lower demo CTA | `placement`, `site_language` |
| `trailer_play` | Visitor starts the embedded trailer | `video_id`, `site_language` |
| `contact_click` | Visitor clicks the press/publishing email | `placement`, `site_language` |

`itch_click` is an outbound referral, not a completed itch.io download. Download completion must be measured on itch.io. All demo CTAs carry UTM source, medium, campaign, placement and language for referral attribution. The website sends no email address, form input, query string, or user ID in its custom events. YouTube only loads after a visitor clicks play.

## Validate after supplying the ID

1. Deploy the configuration and allow analytics in a fresh browser session.
2. Check GA4 Realtime / DebugView and browser network requests to Google's collection endpoint.
3. Click each demo CTA and play the trailer; verify one custom event per action, with the correct placement/language.
4. Decline or withdraw consent; verify further interaction does not produce collection requests.
5. Register `placement` and `site_language` as event-scoped custom dimensions if needed in GA4 reports.

Existing press-kit and yokai reference pages are preserved and are not instrumented by this homepage upgrade.
