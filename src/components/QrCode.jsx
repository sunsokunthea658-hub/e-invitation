
import Reveal from './Reveal';

export default function QrCode({ t, guest }) {
  const qrImage = '/photos/qr.png';

  const download = () => {
    const a = document.createElement('a');
    a.href = qrImage;
    a.download = 'wedding-payment-qr.png';
    a.click();
  };

  return (
    <section id="qr" className="section section-blush">
      <div className="container text-center">
        <Reveal>
          <h2 className="section-title">
            {t.qrTitle}
          </h2>

          <div className="divider">
            <i className="bi bi-heart-fill" />
          </div>

          <p className="mb-4 mx-auto qr-text">
            {t.qrText}
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="qr-card mx-auto">

            <div className="qr-header">
              <h2>ABA PAYMENT</h2>
            </div>

            <div className="qr-name">
              {guest.trim() || 'SPECIAL GUEST'}
            </div>

            <div className="qr-content">
              <img
                src={qrImage}
                alt="ABA Payment QR"
                className="qr-img"
              />
            </div>

            <div className="qr-footer">
              <p>SCAN TO SEND WEDDING GIFT ❤️</p>

              <button
                type="button"
                className="btn btn-gold"
                onClick={download}
              >
                <i className="bi bi-download me-2" />
                {t.qrDownload}
              </button>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
