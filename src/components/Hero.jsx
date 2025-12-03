import React from "react";
import profileImg from "../assets/pradeep_photo.jpg";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { saveAs } from "file-saver";

const Hero = () => {

  const downloadCV = () => {
    saveAs("/Pradeep_resume.pdf", "Pradeep_resume.pdf");
  };

  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const hireMe = () => {
  const email = "pradeepkumark2812@gmail.com";
  const subject = "Regarding Full Stack Developer Opportunity";
  const body = "Hello,%0D%0A%0D%0AI'm interested in connecting regarding job opportunities.";

  window.open(
    `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`,
    "_self"
  );
};


  return (
    <section className="hero" id="home">

      <div className="bg-effects">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="glow"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <p className="small-heading">Hi I am</p>
          <h1 className="name">Pradeep Kumar</h1>
          <h2 className="title">Full Stack Developer</h2>

          <div className="social-icons">
            <span onClick={() => openLink("https://github.com/Pradeep28122003")}><FaGithub /></span>
            <span onClick={() => openLink("https://www.linkedin.com/in/pradeep11012015/")}><FaLinkedin /></span>
            <span><FaInstagram /></span>
          </div>

          <div className="cta-buttons">
            <button className="btn" onClick={hireMe}>Hire Me</button>

            <button className="btn btn-outline" onClick={downloadCV}>
              Download CV
            </button>
          </div>
        </div>

        <div className="profile-image">
          <div className="image-container">
            <img src={profileImg} className="profile-img" alt="Profile" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
