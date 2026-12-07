<<<<<<< HEAD
# Wedding Invitation (React + Bootstrap, Khmer / English)

Digital wedding invitation:

1. A closed **Khmer-style envelope** (maroon and gold, kbach patterns, lotus seal) on an animated patterned background. Tap it and the flap opens, the letter slides out.
2. The **cover**: title, couple photo, and a box where the guest writes their name.
3. Scroll down: couple info, **countdown** with **Save to calendar**, **schedule**, **photo gallery**, **map**, **RSVP form**, a **QR code**, and **share** buttons (Telegram, Messenger, native share, copy link).
   The whole page sits on an **animated Khmer-pattern background**: a lattice of lotus rosettes that slowly drifts, a breathing golden glow, a sweep of light, and falling lotus petals.
4. **Background music** that starts when the envelope is tapped, with an on/off button.
5. **Khmer / English** switch (top right). The choice is remembered.

## Run it

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # open the address it prints
npm run build      # makes the finished site in the dist/ folder
```

## Make it yours

Everything personal is in **`src/data/config.js`**:

- Names, parents, date and time (`eventDate`, `eventEnd`; Cambodia time is `+07:00`)
- Schedule (add or remove days and events)
- Venue name, address and map position (`lat`, `lng`)
- Photos, music, RSVP settings

All fixed text (buttons, headings) is in **`src/i18n.js`**.

### Photos

1. Copy your pictures into `public/photos/` (for example `cover.jpg`, `groom.jpg`, `bride.jpg`, `1.jpg` to `6.jpg`).
2. In `config.js`, replace each `placeholder(...)` with `photo('cover.jpg')`, etc.

Keep each photo under about 400 KB so the page opens fast on mobile data.

### Map position

Open Google Maps, right-click your venue, click the two numbers at the top of the menu (they copy), and paste them as `lat` and `lng`.

## Background music

1. Put an MP3 file at `public/music/wedding.mp3` (or change the name in `music:` in `config.js`).
2. Done. The music starts when the guest taps the envelope (phones only allow sound after a tap). A round speaker button at the bottom left turns it on and off.

Notes:
- If the file is missing, the speaker button is not shown.
- Use a song you have the right to use (royalty-free music or a licensed track).
- Keep the file under about 3 MB (128 kbps MP3 is plenty).
- To turn music off completely, set `music: ''`.

## RSVP form

Guests write their name, choose yes or no, pick the number of guests, and can leave a message. The name is pre-filled from the cover box.

Choose how you want to receive the answers, in `rsvp` inside `config.js`. You can use one or both:

### Option A: Google Sheet (recommended)

Every answer becomes a row in your own Google Sheet.

1. Create a new Google Sheet.
2. Menu **Extensions > Apps Script**. Delete the sample code and paste this:

```js
function safe(v) {
  // stops guests from typing spreadsheet formulas
  v = String(v == null ? '' : v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName('RSVP') || book.insertSheet('RSVP');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Time', 'Name', 'Attending', 'Guests', 'Message', 'Language']);
  }
  sheet.appendRow([
    data.time, safe(data.name), data.attending, data.guests, safe(data.message), data.lang,
  ]);
  return ContentService.createTextOutput('ok');
}
```

3. Click **Deploy > New deployment**, type **Web app**.
   Execute as: **Me**. Who has access: **Anyone**. Click Deploy and allow the permissions.
4. Copy the **Web app URL** and paste it as `webhookUrl` in `config.js`.

If you change the script later, use **Deploy > Manage deployments > Edit > New version**, otherwise the old code keeps running.

Test it once with your own answer after you put the site online. The page cannot see Google's reply, so it shows "thank you" whenever the guest is online and the request left the phone. If nothing appears in your sheet, the setup (step 3) is the usual cause.

### Option B: Telegram message

Set `telegramUsername: 'yourname'` (without the @). When the guest presses Send, Telegram opens a chat with you with the answer already typed, and the guest presses send there.

If you set both options, the answer goes to your sheet and the guest also sees an "Also message us on Telegram" button.

### If you set neither

The RSVP section is hidden on the live site. It only shows in `npm run dev` (with a yellow demo note) so you can preview it.

## Save to calendar

Under the countdown there are two buttons: **Google Calendar** and **Apple / Outlook** (downloads a `.ics` file that opens in Apple Calendar, Outlook and most other calendar apps).

The event uses `eventDate` as the start, `eventEnd` as the end, and the venue from `config.js`. The `.ics` file also adds a reminder one day before. The title and place follow the language the guest has selected.

## Khmer style (kbach) design

The artwork is a set of small SVG files in **`src/assets/kbach/`**:

| File | Used for |
| --- | --- |
| `lattice.svg` | The repeating background pattern (page and envelope screen) |
| `border.svg` | The vine-and-flame bands (cover frame, section edges, letter) |
| `corner.svg` | The corner ornaments (cover, QR card, envelope screen) |
| `lotus.svg` | The lotus emblem (envelope seal, section dividers) |
| `petal.svg` | The falling petals |

The styling is in `src/styles.css` (search for `khmer-bg`, `Envelope intro`, `petals`).

**Important:** these patterns are my own simplified drawings, inspired by kbach. They are not traditional master designs. For authentic kbach, ask a Khmer graphic designer for SVG files and replace the five files above, keeping the same file names.
- `lattice.svg` must be a tile that repeats without a visible seam. It is 120 x 120. If your tile has a different size, change `120px` in `styles.css` (the `.khmer-bg::before` rule, `.env-stage::before` rule and the `kbDrift` animation).
- In `lotus.svg` only the shape matters (it is used as a mask), so the colour comes from the CSS.

**Change the gold:** the five SVG files use `#c9a45a`. Find and replace it in all five. Page colours are in `:root` at the top of `styles.css`, and the envelope colours are in the `Envelope intro` block.

**Change how strong the pattern is:** in `styles.css`, change `opacity: 0.32` in `.khmer-bg::before` (the page) or `opacity: 0.2` in `.env-stage::before` (the envelope screen).

**Animation:**
- Fewer or more petals: change `count` in `src/components/KhmerBackground.jsx` (page) and `src/components/Envelope.jsx` (envelope screen).
- Remove the whole animated background: delete `<KhmerBackground />` in `src/App.jsx`.
- Phones with "reduce motion" turned on get the pattern without any animation.

## QR code

Near the bottom there is a **QR code** that opens the invitation, with a **Download QR code** button (saves a PNG you can print on a card, a sign, or send in a chat).

1. Put the invitation online first (see below), then set **`siteUrl`** in `src/data/config.js`, for example `siteUrl: 'https://our-wedding.netlify.app/'`. The QR code and the share buttons then always use your real address.
2. Run `npm run build` again and upload the new `dist` folder.
3. Open the live site, scroll to the QR code, and **test it with a phone camera** before you print anything.

Personal QR codes: type a guest's name in the box on the cover. The QR code (and the shared link) then includes that name, and the guest sees their own name when they scan it.

While you test on your own computer, the QR code points to `localhost`, which other phones cannot open. A yellow note under the code tells you this.

After adding the QR code feature, run `npm install` again (it adds the small `qrcode` package).

## Personal links for each guest

Add `?guest=Name` to the link and the cover shows that name already filled in:

```
https://your-site.com/?guest=Sokha
https://your-site.com/?guest=Aunt%20Chanthy
```

Tip: type a guest's name in the cover box, then press Telegram or Messenger. The shared link includes that name automatically.

## Put it online (needed for sharing)

Links to `localhost` only work on your own computer. Upload the `dist/` folder after `npm run build` to any static host. Free options: Netlify, Vercel, Cloudflare Pages, GitHub Pages.

After you have your real address, also set `siteUrl` in `src/data/config.js` (used by the QR code and the share buttons), and edit the `og:` lines in `index.html` (`og:image`, `og:url`). They control the picture and title that Telegram and Messenger show in the link preview. The image URL must be a full `https://` address.

## Sharing notes

- **Telegram**: works on phone and computer.
- **Messenger on phone**: opens the Messenger app share screen (the app must be installed).
- **Messenger on computer**: needs a free Facebook App ID in `facebookAppId` (config.js) for the send dialog. Without it, the button copies the link and opens messenger.com so you can paste it.
- **More**: shows only on browsers that support the system share sheet (most phones).

## Please check the Khmer text

The Khmer wording (greetings, ceremony names, RSVP text) is a draft. Have a Khmer speaker in your family read it and adjust `src/i18n.js` and `src/data/config.js` before you send it out.
=======
# e-invitation
>>>>>>> e85725597636a5216a7738ea77131bfd5625228f
