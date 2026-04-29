import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, CreditCard } from "lucide-react";

export function SiteFooter() {
  return (
    <footer
      className="relative mt-32 pt-20 pb-10"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, oklch(0.97 0.005 20) 30%, oklch(0.95 0.005 20) 100%)",
        borderTop: "1px solid oklch(0.42 0.15 20 / 0.15)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid md:grid-cols-4 gap-10 pb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-md flex items-center justify-center font-display font-black text-white"
                style={{ background: "var(--gradient-maroon)", boxShadow: "var(--shadow-maroon)" }}
              >
                FM
              </div>
              <div>
                <div className="text-satin font-display font-black text-2xl tracking-wider">
                  FAST MOVERS
                </div>
                <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  Estill Springs, TN
                </div>
              </div>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-6">
              Leave the heavy lifting to us. 16 Years. Thousands of Moves. Zero Excuses.
            </p>

            <div>
              <h4 className="font-display text-xs tracking-[0.25em] mb-3 text-satin flex items-center gap-2">
                <CreditCard size={14} className="text-primary" />
                Payment Methods
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Cash", "Check", "Visa", "Mastercard", "Amex", "Discover", "Zelle", "Venmo", "CashApp"].map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1.5 text-xs font-display tracking-wider uppercase rounded-md border text-muted-foreground"
                    style={{
                      background: "oklch(1 0 0)",
                      borderColor: "oklch(0.42 0.15 20 / 0.2)",
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm tracking-[0.2em] mb-4 text-satin">Reach Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-primary" />
                <a href="tel:9314341995" className="hover:text-foreground">(931) 434-1995</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                <a href="mailto:fastmoversllc931@gmail.com" className="hover:text-foreground break-all">
                  fastmoversllc931@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                Winchester, TN & surrounding counties
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm tracking-[0.2em] mb-4 text-satin">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground">Home</Link></li>
              <li><Link to="/about" className="hover:text-foreground">About Us</Link></li>
              <li><Link to="/services" className="hover:text-foreground">All Services</Link></li>
              <li><Link to="/pricing" className="hover:text-foreground">Pricing</Link></li>
              <li><Link to="/same-day" className="hover:text-foreground">Same Day Moves</Link></li>
              <li><Link to="/in-home-estimate" className="hover:text-foreground">Free In-Home Estimate</Link></li>
              <li><Link to="/community-heroes" className="hover:text-foreground">Community Heroes</Link></li>
              <li><Link to="/moving-tips" className="hover:text-foreground">Moving Advice</Link></li>
              <li><Link to="/service-area" className="hover:text-foreground">Service Area</Link></li>
              <li><Link to="/faq" className="hover:text-foreground">FAQ</Link></li>
              <li><Link to="/what-happens-next" className="hover:text-foreground">What Happens Next</Link></li>
              <li><Link to="/hiring" className="hover:text-foreground">Now Hiring</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="divider-maroon" />

        <div className="pt-6 text-center">
          <p className="font-display text-sm tracking-[0.25em] uppercase text-muted-foreground">
            Fast Movers <span className="text-primary">|</span> 16 Years. Thousands of Moves. Zero Excuses.
          </p>
        </div>
      </div>
    </footer>
  );
}
