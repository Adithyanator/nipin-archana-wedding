# Nipin & Archana

A mobile wedding invitation for Saturday, 16 January 2027. All seven screens, the artwork and the typefaces are bundled here. No package installation, build process, database or API key is needed.

## Preview and publish

1. Extract the ZIP into its own folder. The project root is the folder containing `index.html`.
2. To test it locally, run `python3 -m http.server 8080` from that folder and visit `http://localhost:8080`.
3. To deploy, import a repository containing these files in Vercel. Set the framework preset to **Other**, leave the build command empty and use the project root as the output directory. If you already use the Vercel CLI, run `vercel` from this folder for a preview, then `vercel --prod` when you are ready to publish.
4. Check the invitation on your phones before sharing the production URL. The website includes both families’ home addresses. Search engines are asked not to index the site, but anyone with the public link can read it.

## Review before sharing

- Confirm the Malayalam lettering and the family spellings. The portrait is an AI rendering based on the supplied photograph and the fonts are visual matches. The contact number from the printed card is omitted.
- The Thalikkettu at Guruvayoor starts at 6 AM IST. The countdown runs to the same time. The marriage function is 10:30–11:30 AM and the reception is 5–8 PM, both in India.
- The calendar download is one wedding-day reminder spanning 6 AM to 8 PM in India. Devices will display the equivalent time in their own time zone.
- The three **View map** links search Google Maps by venue name and address. Check the results. To use exact pins, replace each Google Maps link in `index.html` with the venue's share URL.
- All information is in `index.html`. If the date or time changes, update the visible text, page metadata, the `datetime` attribute on `#wedding-date` and `nipin-archana.ics`. The timer reads the date directly from the markup. The calendar file uses UTC.

## Add the final venue photos

Export square WebP photos around 800 × 800 pixels. Replace the files below, keeping the filenames.

| Event | File |
| --- | --- |
| Thalikkettu | `assets/guruvayoor.webp` |
| Marriage function | `assets/kadeeja-kastle.webp` |
| Reception | `assets/grace.webp` |

For natural photo color, add `class="photo"` to the corresponding image tag in `index.html`. For instance, the first tag becomes `<img class="photo" src="assets/guruvayoor.webp" alt="">`. The empty alt text is intentional as the venue is named immediately beside the image. To use JPEG images instead, adjust the corresponding filenames and extensions in `index.html`.

## Navigation and accessibility

Tap the closed doors to open them. Tap the page or use the bottom controls to continue. Use the left arrow for the previous screen. After the family details, the Cherpulassery and Edappal painting appears automatically on the next tap. Tap the painting to see the wedding celebrations, or swipe right to go back. The circular arrow on the last page replays the invitation. The site supports keyboard arrows and the device’s reduced motion setting.

Opening the doors starts “Ambalappuzhe (Violin Version)” by Nikhil Neelakandan and Antony Jos. It loops across pages. Use the speaker in the top right to pause or resume the music. Closing the doors rewinds the track and preserves your sound preference.

## Artwork and fonts

The event illustrations are placeholders. The hometown painting is a symbolic collage, with reference credits in `assets/hometowns-credits.txt`. The Malayalam title in `assets/makarathil.svg` is a vector drawing traced from the supplied card photograph. The remaining artwork was generated for this invitation using the supplied design and portrait references.

Nupuram, Nupuram Calligraphy, Imperial Script, EB Garamond and Cinzel are bundled locally. The corresponding SIL Open Font License files are included in `fonts/`.
