import './Contact.css';

export default function Contact({ socials }) {
  return (
    <section id="contact" className="section container">
      <div className="contact-wrapper glass-card">
        <div className="contact-text">
          <h2 className="section-title" style={{textAlign: 'left'}}>Get In Touch</h2>
          <p>I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
          <div className="social-links mt-4">
            <a href={socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={socials.twitter} target="_blank" rel="noreferrer">Twitter</a>
          </div>
        </div>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}
