import { placeholder } from '../utils';

/*
 * EDIT THIS FILE to make the invitation yours.
 *
 * Photos: copy your pictures into  public/photos/  and use  photo('name.jpg')
 * instead of placeholder(...). Example:  photo: photo('cover.jpg')
 */
export const photo = (name) => `${import.meta.env.BASE_URL}photos/${name}`;

export const wedding = {
  // Optional. Only needed for the desktop "Send in Messenger" dialog.
  // Create a free app at developers.facebook.com and paste its App ID here.
  facebookAppId: '',

  // Your real website address, once the invitation is online, for example
  // 'https://our-wedding.netlify.app/'. The QR code and the share buttons use it.
  // Leave '' while you are testing (they then use the address in the browser).
  siteUrl: '',

  // Main ceremony start time. The countdown counts down to this moment.
  // Format: YYYY-MM-DDTHH:mm:ss+07:00  (+07:00 = Cambodia time)
  eventDate: '2027-02-20T07:00:00+07:00',

  // When the day's events finish. Used for the "Save to calendar" entry.
  eventEnd: '2027-02-20T21:00:00+07:00',

  // Background music. Put your MP3 at public/music/wedding.mp3 (or change the name here).
  // It starts when the guest taps the envelope. Use '' to turn music off.
  music: `${import.meta.env.BASE_URL}music/song.mp3`,

  // RSVP. Fill in at least one, otherwise the RSVP section is hidden on the live site.
  rsvp: {
    // Google Apps Script web-app address that saves answers into a Google Sheet.
    // Step-by-step instructions are in README.md.
    webhookUrl: 'https://docs.google.com/spreadsheets/d/1GDvgD7LGuwW8wuzVZOiqfyat2zrcKpzj67-XGa64pcg/edit?gid=0#gid=0',
    // Your Telegram username, without the @. The guest's answer opens in your chat
    // as a ready-to-send message.
    telegramUsername: 'Thea1111',
  },

  cover: { photo: photo('cover.jpg', 800, 1000, 345) },

  groom: {
    photo: photo('man.jpg', 600, 600, 210),
    name: { en: 'Vibol', km: 'វិបុល' },
    full: { en: 'Mr. Vibol Chan', km: 'លោក ចាន់ វិបុល' },
    parents: {
      en: 'Mr. Chan Rithy & Mrs. Sok Sophea',
      km: 'លោក ចាន់ រិទ្ធី និង លោកស្រី សុខ សុភា',
    },
  },

  bride: {
    photo: photo('woman.jpg', 600, 600, 330),
    name: { en: 'Sreyneang', km: 'ស្រីនាង' },
    full: { en: 'Ms. Sreyneang Kim', km: 'កញ្ញា គឹម ស្រីនាង' },
    parents: {
      en: 'Mr. Kim Sokun & Mrs. Heng Chanthy',
      km: 'លោក គឹម សុគុណ និង លោកស្រី ហេង ចាន់ធី',
    },
  },

  // Schedule. Add or remove days and events freely.
  days: [
    {
      date: '2027-02-19',
      label: { en: 'Day 1', km: 'ថ្ងៃទី១' },
      events: [
        { time: '16:00', title: { en: 'Monks chanting & blessing', km: 'ពិធីសូត្រមន្ត' } },
        
      ],
    },
    {
      date: '2027-02-20',
      label: { en: 'Day 2', km: 'ថ្ងៃទី២' },
      events: [
        { time: '06:00', title: { en: 'Wedding procession', km: 'ពិធីហែជំនូន' } },
        { time: '07:00', title: { en: 'Hair-cutting ceremony', km: 'ពិធីរាប់ជំនូន' } },
        { time: '08:00', title: { en: 'Hair-cutting ceremony', km: 'ពិធីសំពះផ្ទឹម' } },
        { time: '09:00', title: { en: 'Blessing & wrist-tying ceremony', km: 'ពិធីចង់ដៃ' } },
        { time: '10:00', title: { en: 'Hair-cutting ceremony', km: 'ពិធីកាត់សក់' } },
        { time: '18:00', title: { en: 'Wedding reception dinner', km: 'ពិធីជប់លៀង' } },
      ],
    },
  ],

  venue: {
    name: { en: 'Your Wedding Venue', km: 'ទីតាំងពិធីមង្គលការ' },
    address: {
      en: 'Street 123, Phnom Penh, Cambodia',
      km: 'ផ្លូវលេខ ១២៣ រាជធានីភ្នំពេញ',
    },
    // Get these from Google Maps: right-click the place > click the numbers to copy.
    lat: 11.561163734297127,
    lng: 104.92160809542024,
  },

  gallery: [
    photo('p1.jpg', 800, 800, 350),
    photo('p2.jpg', 800, 800, 20),
    photo('p3.jpg', 800, 800, 200),
    photo('p4.jpg', 800, 800, 280),
    photo('p5.jpg', 800, 800, 140),
    photo('p6.jpg', 800, 800, 320),
  ],
};
