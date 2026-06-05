function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">Contact</div>

        <div className="contact-grid">
          <div className="contact-panel card">
            <h2>Get In Touch</h2>

            <p>
              Feel free to reach out for collaborations, internships,
              freelance projects, or networking opportunities.
            </p>

            <ul className="about-list" style={{ marginTop: "22px" }}>
              <li>
                <strong>📧 Email:</strong>{" "}
                <a href="mailto:michaelamasresha6@gmail.com">
                  michaelamasresha6@gmail.com
                </a>
              </li>

              <li>
                <strong>💻 GitHub:</strong>{" "}
                <a
                  href="https://github.com/michaelastudio"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/michaelastudio
                </a>
              </li>

              <li>
                <strong>📱 Telegram:</strong>{" "}
                <a
                  href="@Mikaela_MT"
                  target="_blank"
                  rel="noreferrer"
                >
                  @Mikaela_MT
                </a>
              </li>

              <li>
                <strong>☎ Phone:</strong>{" "}
                <a href="tel:+251900000000">
                  +251 935331887
                </a>
              </li>

              <li>
                <strong>🎓 University:</strong> Debre Berhan University
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
