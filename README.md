# Mohsin Bin Javed website

Frontend-only website: React 19, Vite, Tailwind CSS 4, GSAP with ScrollTrigger. No backend, admin or cart.

## Run it
```
npm install
npm run dev
```
Open http://localhost:5173

## Change the details
Phone, email, address, social links and the next batch are all in `src/config/site.js`.

## Change the program
The price, payment link, reasons to join, before and after lists and terms are in `src/config/program.js`. The questions are in `src/components/Questions.jsx`.

## Change the batches
Write each batch in `batches` in `src/config/program.js`, and the line shown at the top of Home, Program and Contact in `nextBatch` in `src/config/site.js`. That line goes away by itself after the start date.

## Change the "ways to connect" section
The four moving cards on Home are in `src/config/ways.js`. Paste a short Cloudinary video in `clip` and it plays instead of the picture.

## Change his photo
Replace the file and its size in `photo` in `src/config/site.js`. Every page uses it.

## Add testimonials
Everything is in `src/config/testimonials.js`. Delete the empty entries you don't use.
- `reels`: vertical student videos. Upload each to Cloudinary and paste its link in `src`.
- `stories`: the large card at the top, the students around it, and the "where they started" rows. Photos go in `public/photos/`.
- `quotes`: short written testimonials, in the student's own words.

## Put it online
1. Write the website's address in `url` in `src/config/site.js`. The sitemap and the picture in shared links need it.
2. Run `npm run build`. It creates `dist/` with a finished page for every address, and lists what is still a placeholder.
3. Upload everything inside `dist/`, including the hidden `.htaccess`, to the website's main folder. The site must sit at the top of the domain, not in a subfolder.

Testimonials stays hidden from search engines while it still has demo content.
