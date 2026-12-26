# Traditional South Indian Wedding Invitation

A standalone HTML/CSS/JavaScript invitation built from the visual direction and downloaded image assets in the supplied MyShaadhi Link reference archive. It is an original implementation, not the site's proprietary source code.

## Run locally

1. Extract the ZIP.
2. Open this folder in VS Code and use Live Server, or run `python -m http.server 8000` in this folder.
3. Visit `http://localhost:8000`.

## Customize the invitation

Edit `config/wedding-data.js`:
- Couple names and parents
- Wedding date and Muhurtham time
- Venue and directions URL
- Event cards (add/remove event objects)
- Gallery image paths
- Background music path

Replace sample images in `assets/images/` with your own photos and update the matching paths in the config. To enable music, add your licensed audio file under `assets/audio/` and set `musicFile` to its relative path in `config/wedding-data.js`. Browsers require a guest click before playback.

## Features

- Traditional South Indian maroon, ivory and antique-gold visual style
- Personalized greeting via `?to=Guest%20Name`
- Opening invitation interaction and scroll reveals
- Live countdown to the configured wedding date
- Config-driven event cards and gallery
- Fullscreen gallery lightbox
- Optional music toggle
- RSVP form validation with local-browser demo storage
- WhatsApp sharing, copy link and downloadable calendar event
- Responsive mobile/tablet/desktop layouts
- Reduced-motion accessibility support

## Important demo limitations

RSVP submissions are stored only in the current browser using localStorage. They are not sent to a server. To collect real guest responses from multiple devices, connect the form to a backend such as Firebase or Supabase. Google Maps directions open a search URL based on the configured venue.

## Premium visual update

The upgraded edition adds a richer royal-temple palette, refined Cinzel / Playfair Display / Cormorant / Great Vibes typography, paper grain, ornamental frames, cinematic hero treatment, gold button sheen, layered section borders, richer image framing, animated countdown styling, scroll progress, header glass effect, subtle pointer parallax, and refined reveal choreography. It also respects reduced-motion preferences and does not force audio playback.


## Manoj & Niharika wedding edition
- Wedding date: Thursday, 31 December 2026. Muhurtham time is intentionally marked as to be announced.
- Groom: Manoj, son of Sri Korukonda Raja Reddy & Smt. Lavanya.
- Bride: Niharika, daughter of Sri Padala Srinivas & Smt. Lasya.
- Venue directions use the exact Google Maps short link supplied by the family.
- All image assets in `assets/images/` are PNG files. The venue section uses the isolated watercolor gopuram artwork for a cleaner temple illustration.
- RSVP responses are stored in the current browser only; a backend is required for collecting responses across devices.


## Latest celebration and music update
- Added Haldi Ceremony on Wednesday, 30 December 2026, before the wedding on 31 December 2026.
- Added the supplied `vaa-kannamma.mp3` soundtrack. It starts only after the guest taps **Open Invitation**, in line with browser audio rules; the music toggle can pause/resume it.
- Reworked the first-screen temple artwork and background, with animated opening temple doors before revealing the invitation sections.
- Rounded the celebration, venue, RSVP, gallery and photo cards for a softer premium finish.
- The Haldi event uses the included Haldi artwork; replace it with a real family photo whenever available.
