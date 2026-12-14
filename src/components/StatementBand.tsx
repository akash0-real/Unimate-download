export function StatementBand() {
  return (
    <section className="statement-band" aria-labelledby="statement-heading">
      <div className="container">
        <div className="statement-band__inner">
          <h2 id="statement-heading" className="statement-band__heading">
            Locked to your college domain.
          </h2>

          <div className="statement-band__body">
            <p>
              Sign in with a .edu, .edu.in, or .ac.in OTP. Every directory, study desk, and message
              thread stays isolated to verified students on your campus, with no bots and no AI
              training on student data.
            </p>
            <p className="statement-band__specs">
              Rust 1.80+, Axum 0.8, egui desktop client, and zero-dependency /web/ PWA.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
