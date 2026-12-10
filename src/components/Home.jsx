
import profilePic from "../assets/pic.png";

function Home() {
  return (
    <section id="home" className="home">
      <div>
        <h1>Hello, I'm Your Name</h1>
        <h2>React Developer</h2>

        <p>
          I build modern websites and web applications
          using React, JavaScript and modern technologies.
        </p>

        <a href="#projects" className="btn">
          View My Work
        </a>
      </div>

      <div className="profile">
        <img
          src={profilePic}
          alt="Profile"
        />
      </div>
    </section>
  );
}

export default Home;
