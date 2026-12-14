import { UNIMATE_RELEASES_URL, UNIMATE_REPO_URL, UNIMATE_VERSION } from '../data/unimate';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand-link">
              <img
                src="./assets/icon.svg"
                alt=""
                className="brand-link__icon"
                width={32}
                height={32}
              />
              <span>UniMate.</span>
            </a>
            <p className="footer-brand__desc">
              Human-only, verified campus collaboration OS built in Rust. Open source under the MIT
              License.
            </p>
          </div>

          <div>
            <h3 className="footer-col__heading">Product</h3>
            <ul className="footer-col__list">
              <li>
                <a href="#demo" className="footer-col__link">
                  Product video
                </a>
              </li>
              <li>
                <a href="#workflows" className="footer-col__link">
                  Screenshots tour
                </a>
              </li>
              <li>
                <a href="#architecture" className="footer-col__link">
                  Architecture
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__heading">Downloads</h3>
            <ul className="footer-col__list">
              <li>
                <a href="#download" className="footer-col__link">
                  Linux x86_64
                </a>
              </li>
              <li>
                <a href="#download" className="footer-col__link">
                  macOS Apple Silicon
                </a>
              </li>
              <li>
                <a href="#download" className="footer-col__link">
                  Windows x86_64
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__heading">Open Source</h3>
            <ul className="footer-col__list">
              <li>
                <a
                  href={UNIMATE_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  Source repository
                </a>
              </li>
              <li>
                <a
                  href={UNIMATE_RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  GitHub Releases ({UNIMATE_VERSION})
                </a>
              </li>
              <li>
                <a
                  href={`${UNIMATE_REPO_URL}/blob/main/DEPLOYMENT.md`}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  Deployment guide
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          UniMate.
        </div>

        <div className="footer-bottom">
          <span>UniMate · Editorial Brutalist Campus OS</span>
          <span>MIT License · Built with Rust, Axum, and egui</span>
        </div>
      </div>
    </footer>
  );
}
