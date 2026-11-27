export default function Footer({ name, monogram, ui }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <a className="footer-brand" href="#home">
          <span aria-hidden="true" className="brand-mark">{monogram}</span>
          <span>{name}</span>
        </a>
        <a className="back-to-top" href="#home">
          {ui.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
