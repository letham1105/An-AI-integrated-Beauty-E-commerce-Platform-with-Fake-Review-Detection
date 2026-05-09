
import bannerImage from "../minidemo.png";

const Contact = () => {
  return (
    <>
      <style>{FONTS + STYLES}</style>

      {/* ── Hero Banner ── */}
      <div className="ct-hero">
        <img src={bannerImage} alt="Contact Banner" className="ct-hero-img" />
        <div className="ct-hero-overlay">
          <p className="ct-hero-eyebrow">
            <span className="ct-dline" />
            Reach Out
            <span className="ct-dline" />
          </p>
          <h1 className="ct-hero-title">We'd Love to<br /><em>Hear From You</em></h1>
        </div>
      </div>

      {/* ── Main Contact Section ── */}
      <section className="ct-section">
        <div className="ct-container">
          <div className="ct-grid">

            {/* ── LEFT: Info ── */}
            <div className="ct-info-col">
              <p className="ct-eyebrow">
                <span className="ct-dline" />Contact Us<span className="ct-dline" />
              </p>
              <h2 className="ct-title">Get in Touch<br /><em>With Us</em></h2>
              <p className="ct-desc">
                We are always ready to assist you with any questions regarding our
                beauty products, orders, and services. If you have any inquiries or
                requests, feel free to reach out. We are committed to providing you
                with complete satisfaction.
              </p>

              <div className="ct-contacts">
                <ContactCard
                  icon={<LocationIcon />}
                  label="Our Location"
                  value="123 Tran Hung Dao Street — LynStore"
                />
                <ContactCard
                  icon={<PhoneIcon />}
                  label="Phone Number"
                  value="(+84) 81 414 257 9980"
                />
                <ContactCard
                  icon={<EmailIcon />}
                  label="Email Address"
                  value="support@LynStore.com"
                />
              </div>
            </div>

            {/* ── RIGHT: Form ── */}
            <div className="ct-form-col">
              <div className="ct-form-wrap">
                {/* Decorative corner */}
                <span className="ct-deco ct-deco-tr" aria-hidden="true" />
                <span className="ct-deco ct-deco-bl" aria-hidden="true" />

                <p className="ct-form-eyebrow">Send a Message</p>
                <h3 className="ct-form-title">How Can We Help?</h3>
                <div className="ct-form-sep" />

                <form style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <ContactInput type="text"     name="name"    placeholder="Your Name"  />
                  <ContactInput type="email"    name="email"   placeholder="Your Email" />
                  <ContactInput type="tel"      name="phone"   placeholder="Your Phone" />
                  <ContactTextArea name="details" placeholder="Your Message" rows={5} />

                  <button type="submit" className="ct-submit">
                    Send Message
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Map Section ── */}
      <section className="ct-map-section">
        <div className="ct-container">
          <div className="ct-map-header">
            <p className="ct-eyebrow" style={{ justifyContent: "center" }}>
              <span className="ct-dline" />Visit Us<span className="ct-dline" />
            </p>
            <h2 className="ct-title" style={{ textAlign: "center" }}>
              Find Us on<br /><em>the Map</em>
            </h2>
          </div>
          <div className="ct-map-wrap">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.7339261720904!2d108.25065207697536!3d15.975265441942847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3142108997dc971f%3A0x1295cb3d313469c9!2sVietnam%20-%20Korea%20University%20of%20Information%20and%20Communication%20Technology!5e0!3m2!1sen!2s!4v1735048484923!5m2!1sen!2s"
              width="100%" height="440"
              style={{ border: 0, display: "block" }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-hidden="false"
              title="Store Location"
            />
          </div>
        </div>
      </section>
    </>
  );
};

/* ─── Sub-components ─── */
const ContactCard = ({ icon, label, value }) => (
  <div className="ct-card">
    <div className="ct-card-icon">{icon}</div>
    <div>
      <h4 className="ct-card-label">{label}</h4>
      <p className="ct-card-value">{value}</p>
    </div>
  </div>
);

const ContactInput = ({ type, name, placeholder }) => (
  <input
    type={type} name={name} placeholder={placeholder}
    className="ct-input"
  />
);

const ContactTextArea = ({ name, placeholder, rows }) => (
  <textarea
    name={name} placeholder={placeholder} rows={rows}
    className="ct-input ct-textarea"
  />
);

/* ─── Icons ─── */
const LocationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2C10.477 2 6 6.477 6 12c0 7.5 10 18 10 18s10-10.5 10-18c0-5.523-4.477-10-10-10zm0 13.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z" fill="currentColor"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24.3 31.15c-1.35 0-2.9-.35-4.6-1C16.3 28.8 12.55 26.2 9.2 22.85 5.85 19.5 3.25 15.75 1.9 12.3.4 8.6.55 5.55 2.3 3.85c.05-.05.15-.1.2-.15l4.2-2.5c1.05-.6 2.4-.3 3.1.7l2.95 4.4c.7 1.05.4 2.45-.6 3.15L10.35 10.7c1.3 2.1 5 7.25 10.9 10.95l1.1-1.6c.85-1.2 2.2-1.55 3.3-.8l4.4 2.95c1 .7 1.3 2.05.7 3.1l-2.5 4.2c-.05.1-.1.15-.15.2-.9.95-2.2 1.45-3.8 1.45z" fill="currentColor"/>
  </svg>
);
const EmailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 6H4a2 2 0 00-2 2v16a2 2 0 002 2h24a2 2 0 002-2V8a2 2 0 00-2-2zm0 2l-12 8.5L4 8h24zm0 16H4V10.25l12 8.5 12-8.5V24z" fill="currentColor"/>
  </svg>
);

/* ─── Fonts + Styles ─── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap');`;

const STYLES = `
  /* ── Hero ── */
  .ct-hero {
    position: relative;
    height: 52vh;
    min-height: 320px;
    overflow: hidden;
  }
  .ct-hero-img {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    object-fit: cover;
    transform: scale(1.04);
    transition: transform 8s ease;
  }
  .ct-hero:hover .ct-hero-img { transform: scale(1); }
  .ct-hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 60%, transparent 100%);
    display: flex; flex-direction: column;
    justify-content: center;
    padding: 0 10%;
  }
  .ct-hero-eyebrow {
    font-family: 'Inter', sans-serif;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.24em; text-transform: uppercase;
    color: #d4af37;
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 14px;
  }
  .ct-hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 5vw, 3.2rem);
    font-weight: 500; color: #fff;
    letter-spacing: -0.01em; line-height: 1.18;
    margin: 0;
  }
  .ct-hero-title em { font-style: italic; color: #d4af37; }

  /* ── Shared ── */
  .ct-container {
    max-width: 1160px;
    margin: 0 auto;
    padding: 0 32px;
  }
  @media(max-width:640px){ .ct-container{ padding: 0 18px; } }

  .ct-eyebrow {
    font-family: 'Inter', sans-serif;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.22em; text-transform: uppercase;
    color: #d4af37;
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 12px;
  }
  .ct-dline {
    display: inline-block;
    width: 28px; height: 1px;
    background: #d4af37; opacity: 0.45;
    flex-shrink: 0;
  }

  .ct-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.75rem, 3.2vw, 2.5rem);
    font-weight: 500; color: #1a1a1a;
    letter-spacing: -0.01em; line-height: 1.2;
    margin: 0 0 20px;
  }
  .ct-title em { font-style: italic; color: #d4af37; }

  /* ── Main section ── */
  .ct-section {
    background: #fafaf8;
    padding: 88px 0 96px;
  }
  .ct-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 72px;
    align-items: start;
  }
  @media(max-width:900px){
    .ct-grid { grid-template-columns: 1fr; gap: 48px; }
    .ct-section { padding: 60px 0 72px; }
  }

  /* Info col */
  .ct-info-col {}
  .ct-desc {
    font-family: 'Inter', sans-serif;
    font-size: 0.92rem; color: #777;
    line-height: 1.8; margin: 0 0 36px;
  }

  .ct-contacts { display: flex; flex-direction: column; gap: 24px; }
  .ct-card {
    display: flex; align-items: flex-start; gap: 18px;
    padding: 18px 20px;
    background: #fff;
    border: 1px solid #f0ece4;
    border-radius: 2px;
    transition: box-shadow 0.25s, border-color 0.25s;
  }
  .ct-card:hover {
    border-color: rgba(212,175,55,0.4);
    box-shadow: 0 6px 28px rgba(212,175,55,0.1);
  }
  .ct-card-icon {
    width: 44px; height: 44px; flex-shrink: 0;
    border-radius: 1px;
    background: linear-gradient(135deg, #fdf9ee, #faf4d8);
    border: 1px solid #f0e5b0;
    color: #d4af37;
    display: flex; align-items: center; justify-content: center;
  }
  .ct-card-label {
    font-family: 'Inter', sans-serif;
    font-size: 0.68rem; font-weight: 600;
    letter-spacing: 0.12em; text-transform: uppercase;
    color: #aaa; margin: 0 0 4px;
  }
  .ct-card-value {
    font-family: 'Inter', sans-serif;
    font-size: 0.9rem; color: #333;
    margin: 0; font-weight: 400;
  }

  /* Form col */
  .ct-form-col {}
  .ct-form-wrap {
    background: #fff;
    border: 1px solid #f0ece4;
    border-radius: 2px;
    padding: 44px 40px 48px;
    position: relative;
    box-shadow: 0 4px 40px rgba(0,0,0,0.04);
    overflow: hidden;
  }
  @media(max-width:640px){ .ct-form-wrap{ padding: 30px 22px 36px; } }

  /* Decorative SVG corners */
  .ct-deco {
    position: absolute; z-index: 0; pointer-events: none;
    width: 80px; height: 80px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%);
  }
  .ct-deco-tr { top: -20px; right: -20px; width: 120px; height: 120px; }
  .ct-deco-bl { bottom: -24px; left: -24px; width: 140px; height: 140px; }

  .ct-form-eyebrow {
    font-family: 'Inter', sans-serif;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.22em; text-transform: uppercase;
    color: #d4af37;
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 10px;
  }
  .ct-form-eyebrow::before, .ct-form-eyebrow::after {
    content: ''; flex: 1; height: 1px;
    background: #d4af37; opacity: 0.3;
  }
  .ct-form-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.45rem; font-weight: 500;
    color: #1a1a1a; letter-spacing: -0.01em;
    text-align: center; margin: 0 0 6px;
  }
  .ct-form-sep {
    height: 1px;
    background: linear-gradient(to right, transparent, #e8e2d9, transparent);
    margin: 18px 0 24px;
  }

  .ct-input {
    font-family: 'Inter', sans-serif;
    font-size: 0.875rem; color: #1a1a1a;
    background: #fafaf8;
    border: 1px solid #ede8df;
    border-radius: 1px;
    padding: 12px 15px;
    width: 100%; box-sizing: border-box;
    outline: none;
    transition: border-color 0.22s, box-shadow 0.22s, background 0.22s;
  }
  .ct-input::placeholder { color: #c0b8ac; }
  .ct-input:focus {
    border-color: #d4af37;
    box-shadow: 0 0 0 3px rgba(212,175,55,0.1);
    background: #fff;
  }
  .ct-textarea { resize: vertical; min-height: 120px; }

  .ct-submit {
    font-family: 'Inter', sans-serif;
    font-size: 0.72rem; font-weight: 500;
    letter-spacing: 0.15em; text-transform: uppercase;
    width: 100%; padding: 14px 20px;
    background: #111; color: #fff;
    border: none; border-radius: 1px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 10px;
    transition: background 0.25s, letter-spacing 0.25s;
  }
  .ct-submit:hover { background: #d4af37; letter-spacing: 0.2em; }

  /* ── Map section ── */
  .ct-map-section {
    background: #fff;
    padding: 80px 0 0;
  }
  .ct-map-header { text-align: center; margin-bottom: 40px; }
  .ct-map-header .ct-eyebrow { justify-content: center; }

  .ct-map-wrap {
    border: 1px solid #f0ece4;
    border-radius: 2px;
    overflow: hidden;
    box-shadow: 0 8px 48px rgba(0,0,0,0.07);
  }
  .ct-map-wrap iframe { display: block; width: 100%; }
`;

export default Contact;


const ContactInputBox = ({ type, placeholder, name }) => {
    return (
        <>
            <div className="mb-6">
                <input
                    type={type}
                    placeholder={placeholder}
                    name={name}
                    className="w-full rounded border border-stroke px-[14px] py-3 text-base text-body-color outline-none focus:border-primary dark:border-dark-3 dark:bg-dark dark:text-dark-6"
                />
            </div>
        </>
    );
};