
const Contact = () => {
  return (
    <section className="contact-container">
      <div className="contact-wrapper">

        {/* Left Section */}
        <div className="contact-info">
          <span className="contact-tag">
            <span className="contact-tag-dot"></span>
            GET IN TOUCH
          </span>

          <h1>
            Let's connect over
            <span className="contact-highlight"> good food!</span>
          </h1>

          <p className="contact-description">
            Enjoying Faesto? Have suggestions, feedback, or
            ideas to make it better? I'd love to hear from you!
          </p>

          <p className="contact-description">
            I'm Ankit, the developer behind Faesto.
            Whether you have questions about the platform,
            want to share your experience, or simply want
            to connect, feel free to reach out.
          </p>

          {/* Contact Details */}
          <div className="contact-methods">

            <a href="mailto:ankitnair8871@gmail.com" className="contact-method">
              <div className="contact-method-icon email-icon">
                <span>✉</span>
              </div>
              <div className="contact-method-text">
                <span>Email Me</span>
                <h3>ankitnair8871@gmail.com</h3>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="tel:9131130573"
              className="contact-method"
            >
              <div className="contact-method-icon phone-icon">
                <span>☎</span>
              </div>
              <div className="contact-method-text">
                <span>Call Me</span>
                <h3>9131130573</h3>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/ankit-nair-a57414187/"
              target="_blank"
              rel="noreferrer"
              className="contact-method"
            >
              <div className="contact-method-icon linkedin-icon">
                <span>in</span>
              </div>
              <div className="contact-method-text">
                <span>LinkedIn</span>
                <h3>Let's connect professionally</h3>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://github.com/ankit8871261605"
              target="_blank"
              rel="noreferrer"
              className="contact-method"
            >
              <div className="contact-method-icon github-icon">
                <span>⌘</span>
              </div>
              <div className="contact-method-text">
                <span>GitHub</span>
                <h3>Explore my projects</h3>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

          </div>
        </div>

        {/* Right Section */}
        <div className="contact-visual">
          <div className="contact-visual-top">
            <span className="visual-label">A LITTLE ABOUT FAESTO</span>
            <span className="visual-emoji">🍕</span>
          </div>

          <div className="food-illustration">
            <div className="food-circle">
              🍔
            </div>
            <div className="food-floating food-one">🍟</div>
            <div className="food-floating food-two">🍕</div>
            <div className="food-floating food-three">🥤</div>
          </div>

          <h2>
            Good food.
            <br />
            Great experiences.
          </h2>

          <p>
            Faesto is all about making restaurant discovery
            easier and helping you find your next favourite
            meal. Your feedback and ideas make this journey
            even better.
          </p>

          <div className="contact-visual-divider"></div>

          <div className="creator-info">
            <div className="creator-avatar">AN</div>
            <div>
              <span>BUILT WITH ❤️ BY</span>
              <h3>Ankit Nair</h3>
              <p>Software Developer & Creator of Faesto</p>
            </div>
          </div>

          <div className="contact-visual-footer">
            <span>MADE FOR FOOD LOVERS</span>
            <span>FAESTO © 2026</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
