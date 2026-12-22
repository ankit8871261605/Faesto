
const AboutUs = () => {
  return (
    <section className="about-container">

      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">
            MORE THAN JUST FOOD
          </span>

          <h1>
            Discover food.
            <br />
            Discover <span>Faesto.</span>
          </h1>

          <p>
            Finding your next favourite meal should be exciting,
            not complicated. Faesto brings restaurants, delicious
            food, and new experiences closer to you.
          </p>

          <a href="/" className="about-explore-btn">
            Explore Faesto <span>↗</span>
          </a>
        </div>

        <div className="about-hero-visual">
          <div className="about-food-circle">
            🍔
          </div>
          <span className="about-floating-food food-a">🍕</span>
          <span className="about-floating-food food-b">🍟</span>
          <span className="about-floating-food food-c">🥤</span>
          <span className="about-floating-food food-d">🍩</span>
        </div>
      </div>

      {/* About Section */}
      <div className="about-story">
        <div className="about-story-heading">
          <span className="about-section-tag">OUR STORY</span>
          <h2>
            Good food deserves
            <span> to be discovered.</span>
          </h2>
        </div>

        <div className="about-story-content">
          <p>
            Faesto is a food discovery platform built to make
            exploring restaurants and finding great food a
            simpler and more enjoyable experience.
          </p>

          <p>
            Whether you're craving your favourite comfort food,
            looking for something new, or simply exploring
            restaurants around you, Faesto helps bring food
            choices together in one place.
          </p>

          <p>
            We believe discovering food should be as enjoyable
            as eating it. That's the idea behind Faesto.
          </p>
        </div>
      </div>

      {/* Mission and Vision */}
      <div className="about-values">
        <div className="about-value-card mission-card">
          <div className="about-value-icon">🎯</div>
          <span>OUR MISSION</span>
          <h2>Making food discovery simple.</h2>
          <p>
            To create an easy and enjoyable way for people
            to explore restaurants, discover different cuisines,
            and find food they'll love.
          </p>
        </div>

        <div className="about-value-card vision-card">
          <div className="about-value-icon">🌟</div>
          <span>OUR VISION</span>
          <h2>More discoveries. More delicious moments.</h2>
          <p>
            To build a platform that makes discovering
            great food an exciting part of everyone's day.
          </p>
        </div>
      </div>

      {/* Why Faesto */}
      <div className="about-why">
        <div className="about-why-heading">
          <span className="about-section-tag">WHY FAESTO?</span>
          <h2>Made for people who <span>love food.</span></h2>
          <p>
            A simple idea with one goal: making your next
            food discovery a great one.
          </p>
        </div>

        <div className="about-features">

          <div className="about-feature">
            <div className="feature-icon">🔎</div>
            <h3>Discover Restaurants</h3>
            <p>
              Explore restaurants and find interesting places
              to satisfy your cravings.
            </p>
          </div>

          <div className="about-feature">
            <div className="feature-icon">🍽️</div>
            <h3>Explore Food</h3>
            <p>
              Browse different food options and discover
              something new to enjoy.
            </p>
          </div>

          <div className="about-feature">
            <div className="feature-icon">❤️</div>
            <h3>Better Experiences</h3>
            <p>
              Enjoy a simple, convenient and engaging
              restaurant discovery experience.
            </p>
          </div>

        </div>
      </div>

      {/* Creator Section */}
      <div className="about-creator">
        <div className="creator-visual">
          <div className="creator-circle">
            👨‍💻
          </div>
          <span className="creator-floating">💡</span>
        </div>

        <div className="creator-content">
          <span className="about-section-tag">
            THE PERSON BEHIND FAESTO
          </span>

          <h2>
            Built with passion,
            <span> by Ankit.</span>
          </h2>

          <p>
            Hi, I'm Ankit Nair, a Software Developer passionate
            about building web applications and creating
            meaningful digital experiences.
          </p>

          <p>
            Faesto started as a project to explore the world
            of food discovery while building something useful
            with modern web technologies. It's a combination
            of learning, creativity, and my interest in
            developing practical applications.
          </p>

          <p>
            This is just the beginning, and there's a lot
            more cooking!
          </p>

          <div className="creator-social-links">
            <a
              href="https://github.com/ankit8871261605"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ankit-nair-a57414187/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="about-bottom">
        <span>GOOD FOOD IS ALWAYS A GOOD IDEA 🍕</span>
        <h2>Ready to find your next favourite meal?</h2>
        <a href="/">Start Exploring Faesto ↗</a>
      </div>

    </section>
  );
};

export default AboutUs;
