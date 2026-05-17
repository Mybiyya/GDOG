import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>&copy; {new Date().getFullYear()} John Doe. All rights reserved.</p>
        <p>Built with Next.js & Vanilla CSS</p>
      </div>
    </footer>
  );
}
