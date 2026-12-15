interface SiteFooterProps {
  isSubpage?: boolean;
}

export function SiteFooter({ isSubpage = false }: SiteFooterProps) {
  const prefix = isSubpage ? './index.html' : '';

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href={isSubpage ? './index.html' : '#top'} className="brand-link">
              <img
                src="./assets/icon.svg"
                alt=""
                className="brand-link__icon"
                width={44}
                height={34}
              />
              <span>
                UniMate<span className="brand-dot">.</span>
              </span>
            </a>
            <p className="footer-brand__desc">
              Verified campus collaboration OS built in Rust. Human-only workspaces isolated to
              your college domain.
            </p>
          </div>

          <div>
            <h3 className="footer-col__heading">Product</h3>
            <ul className="footer-col__list">
              <li>
                <a href={`${prefix}#demo`} className="footer-col__link">
                  Product video
                </a>
              </li>
              <li>
                <a href={`${prefix}#workflows`} className="footer-col__link">
                  Workspace screens
                </a>
              </li>
              <li>
                <a href={`${prefix}#architecture`} className="footer-col__link">
                  Architecture
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__heading">Downloads</h3>
            <ul className="footer-col__list">
              <li>
                <a href={`${prefix}#download`} className="footer-col__link">
                  Linux x86_64
                </a>
              </li>
              <li>
                <a href={`${prefix}#download`} className="footer-col__link">
                  macOS Apple Silicon
                </a>
              </li>
              <li>
                <a href={`${prefix}#download`} className="footer-col__link">
                  Windows x86_64
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__heading">Legal and Privacy</h3>
            <ul className="footer-col__list">
              <li>
                <a href="./terms.html" className="footer-col__link">
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a href="./terms.html#what-we-collect" className="footer-col__link">
                  What We Collect
                </a>
              </li>
              <li>
                <a href="./terms.html#no-ai" className="footer-col__link">
                  Zero-AI Data Pledge
                </a>
              </li>
              <li>
                <a href="./terms.html#email-privacy" className="footer-col__link">
                  Campus Email Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          UniMate<span className="brand-dot">.</span>
        </div>

        <div className="footer-bottom">
          <span>UniMate, Verified Campus Collaboration OS</span>
          <span>Human-only campus workspaces. Never used for AI training.</span>
        </div>
      </div>
    </footer>
  );
}
