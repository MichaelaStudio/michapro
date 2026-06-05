function Footer({ footer }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>{footer.copyright}</p>
        <p>
          Crafted by <strong>{footer.credit}</strong>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
