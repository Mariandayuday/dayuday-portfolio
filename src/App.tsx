import "./App.css";
import { useState, useEffect } from "react";
import { createClient } from '@supabase/supabase-js';

// ✅ SUPABASE CONFIGURATION - REPLACE WITH YOUR ACTUAL CREDENTIALS
const supabaseUrl = 'https://typisqgwqdxxsdyoawbe.supabase.co'; // Replace with your Supabase URL
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR5cGlzcWd3cWR4eHNkeW9hd2JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwMzQ2NjYsImV4cCI6MjA5NTYxMDY2Nn0.Bt2fsdEs9xSkRwKXK0UyIx_QR3Jdn3d1CaFrqFmiiF8'; // Replace with your Supabase anon key
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ✅ BACKGROUND IMAGE (correct place)
import backgroundImg from "./assets/background.png";

// PROFILE IMAGE
import myProfile from "./assets/download (4).jpg";

// GALLERY IMAGES
import img1 from "./assets/download (1).jpg";
import img2 from "./assets/download (2).jpg";
import img3 from "./assets/download (3).jpg";
import img4 from "./assets/download.jpg";

// CERTIFICATE IMAGES (REUSE OR ADD MORE IF YOU HAVE)
import cert1 from "./assets/Installing Systems.png";
import cert2 from "./assets/Setting Up Computer Networks.png";
import cert3 from "./assets/Setting Up Computer Servers.png";
import cert5 from "./assets/Maintaining Systems.png";
import cert4 from "./assets/yyyyyy.png";

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "about",
        "projects",
        "skills",
        "gallery",
        "certificates",
        "contact",
      ];

      for (const section of sections) {
        const element = document.getElementById(section);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      // Insert message into Supabase
      const { error } = await supabase
        .from('messages')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
            created_at: new Date().toISOString(),
            status: 'unread'
          }
        ]);

      if (error) throw error;

      // Success!
      setSubmitStatus({ 
        type: 'success', 
        message: 'Thank you! Your message has been sent successfully.' 
      });
      
      // Clear form
      setFormData({ name: "", email: "", message: "" });
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus({ type: null, message: '' });
      }, 5000);
      
    } catch (error: any) {
      console.error('Error sending message:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: error.message || 'Failed to send message. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      {/* STICKY NAVIGATION BAR */}
      <nav className="nav-bar">
        <div className="nav-links">
          <button
            className={`nav-link ${activeSection === "about" ? "active" : ""}`}
            onClick={() => scrollToSection("about")}
          >
            About
          </button>

          <button
            className={`nav-link ${activeSection === "projects" ? "active" : ""}`}
            onClick={() => scrollToSection("projects")}
          >
            Projects
          </button>

          <button
            className={`nav-link ${activeSection === "skills" ? "active" : ""}`}
            onClick={() => scrollToSection("skills")}
          >
            Skills
          </button>

          <button
            className={`nav-link ${activeSection === "gallery" ? "active" : ""}`}
            onClick={() => scrollToSection("gallery")}
          >
            Gallery
          </button>

          <button
            className={`nav-link ${activeSection === "certificates" ? "active" : ""}`}
            onClick={() => scrollToSection("certificates")}
          >
            Certificates
          </button>

          <button
            className={`nav-link ${activeSection === "contact" ? "active" : ""}`}
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>
        </div>
      </nav>

      {/* HEADER */}
      <header className="header">
        <div style={{ marginBottom: "16px" }}>
          <img
            src={myProfile}
            alt="Profile"
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid #e2e8f0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
            }}
          />
        </div>

        <div className="header-badge">
          ✨ Dayun ikaw sa akong portfolio ✨
        </div>

        <h1 className="name">
          <span className="name-first">MARIAN NACION DAYUDAY</span>
        </h1>

        <p className="role">
          <span className="role-icon">🎓</span>
          Diploma in Information Technology Student
          <span className="role-separator"> | </span>
          <span className="role-icon">💡</span>
          Aspiring IT Professional
        </p>
        <div className="socials">
          <a
            href="https://www.facebook.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link facebook"
          >
            <span>📘</span> Facebook
          </a>

          <a
            href="https://www.instagram.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link instagram"
          >
            <span>📸</span> Instagram
          </a>

          <a
            href="https://github.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link github"
          >
            <span>💻</span> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link linkedin"
          >
            <span>🔗</span> LinkedIn
          </a>
        </div>
      </header>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="section-header">
          <span className="section-icon">👩‍💻</span>
          <h2>About Me</h2>
          <div className="section-line"></div>
        </div>

        <div className="about-content">
          <p className="text">
            I am a Diploma in Information Technology student with a strong interest in
            how modern systems, websites, and applications are designed and developed.
            I am currently building my foundation in programming, database concepts,
            and user interface design through academic projects and hands-on activities.
            <br /><br />
            I enjoy learning new technologies and improving my problem-solving skills
            through coding exercises and real-world system simulations. I am especially
            interested in web development and how front-end design connects with back-end logic
            to create functional and user-friendly applications.
            <br /><br />
            My goal is to continuously grow as an aspiring IT professional by gaining
            practical experience, improving my technical skills, and working on projects
            that help solve real-world problems.
          </p>
        </div>

        <div className="quote-box">
          <span className="quote-mark">"</span>
          <p>
            Learning technology today to build better solutions for tomorrow.
          </p>
          <span className="quote-mark end">"</span>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="section-header">
          <span className="section-icon">📁</span>
          <h2>School Projects</h2>
          <div className="section-line"></div>
        </div>

        <div className="grid">
          <div className="project-card">
            <div className="project-icon">🏪</div>
            <h3>OSA Merchandising System</h3>
            <p>
              Simple system project for school requirement
              and workflow tracking.
            </p>
            <div className="project-tags">
              <span>System Design</span>
              <span>Database</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-icon">📊</div>
            <h3>Class Presentation</h3>
            <p>
              Designed slides and UI layout for academic reporting.
            </p>
            <div className="project-tags">
              <span>UI/UX</span>
              <span>Presentation</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-icon">⚙️</div>
            <h3>System Demo Activity</h3>
            <p>
              Basic demonstration of how a system works in class.
            </p>
            <div className="project-tags">
              <span>Demo</span>
              <span>Logic</span>
            </div>
          </div>

          <div className="project-card">
            <div className="project-icon">🧪</div>
            <h3>Laboratory Exercises</h3>
            <p>
              Hands-on activities for programming and
              IT fundamentals.
            </p>
            <div className="project-tags">
              <span>Programming</span>
              <span>Hands-on</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <div className="section-header">
          <span className="section-icon">⚡</span>
          <h2>Skills I'm Learning</h2>
          <div className="section-line"></div>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-icon">🌐</div>
            <div className="skill-info">
              <span className="skill-name">HTML & CSS Basics</span>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "85%" }}></div>
              </div>
              <span className="skill-percent">85%</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">📜</div>
            <div className="skill-info">
              <span className="skill-name">JavaScript Basics</span>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "75%" }}></div>
              </div>
              <span className="skill-percent">75%</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🎨</div>
            <div className="skill-info">
              <span className="skill-name">UI Design Basics</span>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "80%" }}></div>
              </div>
              <span className="skill-percent">80%</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🧩</div>
            <div className="skill-info">
              <span className="skill-name">Problem Solving</span>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "70%" }}></div>
              </div>
              <span className="skill-percent">70%</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🤝</div>
            <div className="skill-info">
              <span className="skill-name">Teamwork</span>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "90%" }}></div>
              </div>
              <span className="skill-percent">90%</span>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section" id="gallery">
        <h2>Gallery</h2>
        <div className="gallery-grid">
          <div className="gallery-item">
            <img src={img1} alt="Gallery 1" className="gallery-image" />
            <p>After the Defense</p>
          </div>

          <div className="gallery-item">
            <img src={img2} alt="Gallery 2" className="gallery-image" />
            <p>Successful system defense and presentation</p>
          </div>

          <div className="gallery-item">
            <img src={img3} alt="Gallery 3" className="gallery-image" />
            <p>Taking a well-deserved break after intensive coding sessions</p>
          </div>

          <div className="gallery-item">
            <img src={img4} alt="Gallery 4" className="gallery-image" />
            <p>Project defense preparation</p>
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="section" id="certificates">
        <h2>Certificates</h2>
        <div className="certificates-grid">
          <div className="cert-card">
            <img src={cert1} alt="Certificate 1" className="cert-image" />
            <h3>Web Development</h3>
          </div>

          <div className="cert-card">
            <img src={cert2} alt="Certificate 2" className="cert-image" />
            <h3>Cybersecurity</h3>
          </div>

          <div className="cert-card">
            <img src={cert3} alt="Certificate 3" className="cert-image" />
            <h3>IT Fundamentals</h3>
          </div>

          <div className="cert-card">
            <img src={cert5} alt="Certificate 5" className="cert-image" />
            <h3>Programming Basics</h3>
          </div>

          <div className="cert-card">
            <img src={cert4} alt="Certificate 4" className="cert-image" />
            <h3>UI/UX Design</h3>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section" id="contact">
        <div className="section-header">
          <span className="section-icon">📧</span>
          <h2>Contact Me</h2>
          <div className="section-line"></div>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Let's Connect!</h3>
            <p>Feel free to reach out for collaborations, opportunities, or just to say hello!</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>mndayuday.student@asiancollege.edu.ph</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>0967 6426 466</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Philippines</span>
              </div>
            </div>

            <div className="contact-socials">
              <a href="#" className="contact-social-link">📘</a>
              <a href="#" className="contact-social-link">📸</a>
              <a href="#" className="contact-social-link">💻</a>
              <a href="#" className="contact-social-link">🔗</a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                placeholder="Your message here..."
              ></textarea>
            </div>

            {submitStatus.type && (
              <div className={`form-message ${submitStatus.type}`}>
                {submitStatus.message}
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message ✉️'}
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          &copy; 2024 MARIAN NACION DAYUDAY. All rights reserved.
        </p>
        <p>Built with 💻 passion for learning IT</p>
      </footer>
    </div>
  );
}