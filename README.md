# Mohsin Khan Academy website

Frontend-only website: React 19, Vite, Tailwind CSS 4, GSAP with ScrollTrigger. No backend, admin or cart.

## Run it
```
npm install
npm run dev
```
Open http://localhost:5173

## Change the details
Phone, email, address, social links and the next batch are all in `src/config/site.js`.

## Add student reels
Put vertical MP4 files in `public/reels/` (720 x 1280, under about 8 MB each), then fill in `src`, `name` and `course` in the `reels` list in `src/config/reviews.js`. Delete the cards you don't use.

## Add a wide review video
Fill in one entry in the `reviews` list in the same file, using the YouTube video id. Delete the entries you don't use.
The picture comes from YouTube unless you add your own as `public/videos/VIDEO_ID.webp`.

## Add gallery photos
Put the files in `public/photos/gallery/`, then write each path and description in `src/config/gallery.js`. Delete the frames you don't use.

## Put it online
1. Write the website's address in `url` in `src/config/site.js`. The sitemap and the picture in shared links need it.
2. Run `npm run build`. It creates `dist/` with a finished page for every address, and lists what is still a placeholder.
3. Upload everything inside `dist/`, including the hidden `.htaccess`, to the website's main folder. The site must sit at the top of the domain, not in a subfolder.

Reviews and Gallery stay hidden from search engines while they still have empty slots.
