import './Footer.css'

const Footer = () => {
  return (
    <footer class="footer">
  <div class="footer-container">
    <div class="footer-column">
      <h2>Company</h2>
      <ul>
        <li><a href="#">About</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Press</a></li>
      </ul>
    </div>
    <div class="footer-column">
      <h2>Resources</h2>
      <ul>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Docs</a></li>
        <li><a href="#">Support</a></li>
      </ul>
    </div>
    <div class="footer-column">
      <h2>Legal</h2>
      <ul>
        <li><a href="#">Privacy</a></li>
        <li><a href="#">Terms</a></li>
        <li><a href="#">Cookies</a></li>
      </ul>
    </div>
    <div class="footer-column">
      <h2>Follow Us</h2>
      <ul>
        <li><a href="#">Twitter</a></li>
        <li><a href="#">GitHub</a></li>
        <li><a href="#">LinkedIn</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    &copy; <span id="year"></span> Made With ❣️ By Nawaf Rayhan. All rights reserved.
  </div>
</footer>

  );
};

export default Footer;
