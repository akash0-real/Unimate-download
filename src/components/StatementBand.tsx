import { motion } from 'framer-motion';

export function StatementBand() {
  return (
    <section className="statement-band" aria-labelledby="statement-heading">
      <div className="container">
        <motion.div
          className="statement-band__inner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="statement-heading" className="statement-band__heading">
            Built for verified campuses, not noisy social feeds.
          </h2>

          <div className="statement-band__body">
            <p>
              Every UniMate workspace is isolated by college domain via strict email OTP
              verification. No bots, no outsiders, and no AI training on student data.
            </p>
            <div className="statement-band__pills">
              <span className="pill pill--sage">Verified .edu / .ac.in</span>
              <span className="pill pill--sand">Native Rust + egui</span>
              <span className="pill pill--terracotta">Real-Time SSE</span>
              <span className="pill pill--white">Zero-Dep PWA</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
