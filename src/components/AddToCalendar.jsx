// "Save to calendar": a Google Calendar link and an .ics file
// (.ics opens in Apple Calendar, Outlook and most other calendar apps).

const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

// Escape text for the .ics format.
const esc = (s) =>
  String(s)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');

export default function AddToCalendar({ t, lang, w }) {
  const title = `${t.title}: ${w.groom.name[lang]} & ${w.bride.name[lang]}`;
  const where = `${w.venue.name[lang]}, ${w.venue.address[lang]}`;
  const start = utc(w.eventDate);
  const end = utc(w.eventEnd);

  const pageUrl = () => {
    const u = new URL(window.location.href);
    u.search = '';
    u.hash = '';
    return u.toString();
  };
  const details = () => `${t.shareText}\n${pageUrl()}`;

  const googleUrl = () => {
    const p = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${start}/${end}`,
      details: details(),
      location: where,
    });
    return `https://calendar.google.com/calendar/render?${p.toString()}`;
  };

  const downloadIcs = () => {
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:wedding-${start}@wedding-invitation`,
      `DTSTAMP:${utc(new Date().toISOString())}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${esc(title)}`,
      `LOCATION:${esc(where)}`,
      `GEO:${w.venue.lat};${w.venue.lng}`,
      `DESCRIPTION:${esc(details())}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(title)}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="cal">
      <p className="cal-title">
        <i className="bi bi-calendar-plus me-2" />
        {t.addToCalendar}
      </p>
      <div className="d-flex flex-wrap justify-content-center gap-2">
        <a className="btn btn-outline-gold" href={googleUrl()} target="_blank" rel="noreferrer">
          <i className="bi bi-google me-2" />
          {t.googleCal}
        </a>
        <button type="button" className="btn btn-outline-gold" onClick={downloadIcs}>
          <i className="bi bi-apple me-2" />
          {t.icsCal}
        </button>
      </div>
    </div>
  );
}
