import { useState, type FormEvent } from "react";
import { Truck, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";

const STEPS = ["Contact", "Move Details", "Extras", "Review"];

const ADDITIONAL_SERVICES = [
  "Junk Removal",
  "Full Packing",
  "Partial Packing",
  "Car Transport",
  "Cleaning",
];

const SIZE_OPTIONS = [
  "Studio",
  "1-bedroom",
  "2-bedroom",
  "3-bedroom",
  "4+ bedroom",
  "Office / Commercial",
  "Local Move",
  "Long Distance",
  "Storage Unit",
  "POD / Container",
];

const CONTACT_PREF = ["Text", "Phone Call"];

const HERO_GROUPS = [
  "None",
  "Nurse / Student",
  "Police / State Trooper / Park Ranger",
  "Veteran / Active Military / Spouse",
  "EMS",
  "Firefighter / Volunteer Firefighter",
  "Special-Needs Family",
];

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    contactPref: "Text",
    heroGroup: "None",
    zip: "",
    destZip: "",
    date: "",
    size: "1-bedroom",
    extras: [] as string[],
    none: false,
    notes: "",
  });

  const update =
    (k: keyof typeof data) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setData({ ...data, [k]: e.target.value });

  const toggleExtra = (svc: string) => {
    if (data.none) return;
    setData((d) => ({
      ...d,
      extras: d.extras.includes(svc) ? d.extras.filter((s) => s !== svc) : [...d.extras, svc],
    }));
  };

  const toggleNone = () => {
    setData((d) => ({ ...d, none: !d.none, extras: !d.none ? [] : d.extras }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    const extras = data.none ? "None" : data.extras.length ? data.extras.join(", ") : "None selected";
    const subject = encodeURIComponent(`Quote Request — ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nPreferred contact: ${data.contactPref}\nCommunity Hero discount: ${data.heroGroup}\n\nPickup ZIP: ${data.zip}\nDestination ZIP: ${data.destZip}\nMove Date: ${data.date}\nMove Type / Size: ${data.size}\n\nAdditional Services: ${extras}\n\nAdditional Info: ${data.notes}`
    );
    window.location.href = `mailto:fastmoversllc931@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const progress = ((step + (sent ? 1 : 0)) / STEPS.length) * 100;

  return (
    <div className={`glass-panel p-6 md:p-8 ${compact ? "" : ""}`}>
      {/* 3D Truck progress */}
      <div className="mb-8">
        <div className="flex justify-between text-[10px] font-display tracking-[0.2em] uppercase text-muted-foreground mb-3">
          {STEPS.map((s, i) => (
            <span key={s} className={i <= step ? "text-foreground" : ""}>{s}</span>
          ))}
        </div>
        <div className="truck-track">
          <div className="truck-fill" style={{ width: `${progress}%` }} />
          <div className="truck-icon" style={{ left: `${Math.max(4, Math.min(96, progress))}%` }}>
            <Truck size={22} className="text-primary" />
          </div>
        </div>
      </div>

      {sent ? (
        <div className="text-center py-10">
          <div
            className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-white"
            style={{ background: "var(--gradient-maroon)", boxShadow: "var(--shadow-glow)" }}
          >
            <Check size={28} />
          </div>
          <h3 className="font-display text-2xl mb-2 text-satin">Got it.</h3>
          <p className="text-muted-foreground mb-5">
            We are reviewing your details. For a faster estimate, text photos to{" "}
            <a href="sms:9314341995" className="text-primary underline">(931) 434-1995</a>.
          </p>
          <Link to="/what-happens-next" className="btn-ghost-maroon">
            See what happens next
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 0 && (
            <>
              <Field label="Your name" value={data.name} onChange={update("name")} required />
              <Field label="Mobile phone" type="tel" value={data.phone} onChange={update("phone")} required />
              <Field label="Email" type="email" value={data.email} onChange={update("email")} required />
              <SelectField
                label="How should we send your quote?"
                value={data.contactPref}
                onChange={update("contactPref")}
                options={CONTACT_PREF}
              />
              <SelectField
                label="Community Heroes discount (optional)"
                value={data.heroGroup}
                onChange={update("heroGroup")}
                options={HERO_GROUPS}
              />
            </>
          )}
          {step === 1 && (
            <>
              <Field
                label="Pickup ZIP code"
                value={data.zip}
                onChange={update("zip")}
                required
                placeholder="e.g. 37398"
                inputMode="numeric"
                maxLength={5}
              />
              <Field
                label="Destination ZIP code"
                value={data.destZip}
                onChange={update("destZip")}
                required
                placeholder="e.g. 37388"
                inputMode="numeric"
                maxLength={5}
              />
              <Field label="Move date" type="date" value={data.date} onChange={update("date")} required />
              <SelectField
                label="Move type / size"
                value={data.size}
                onChange={update("size")}
                options={SIZE_OPTIONS}
              />
            </>
          )}
          {step === 2 && (
            <>
              <div>
                <span className="block text-[11px] font-display tracking-[0.2em] uppercase text-muted-foreground mb-3">
                  Additional services
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ADDITIONAL_SERVICES.map((svc) => {
                    const active = data.extras.includes(svc);
                    return (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => toggleExtra(svc)}
                        disabled={data.none}
                        className={`text-left px-4 py-3 rounded-md border text-sm font-display tracking-wider uppercase transition-colors ${
                          active
                            ? "border-primary text-white"
                            : "border-border text-muted-foreground hover:text-foreground"
                        } ${data.none ? "opacity-40 cursor-not-allowed" : ""}`}
                        style={
                          active
                            ? { background: "var(--gradient-maroon)" }
                            : { background: "oklch(1 0 0)" }
                        }
                      >
                        <span className="flex items-center gap-2">
                          {active && <Check size={14} />}
                          {svc}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={toggleNone}
                  className={`mt-3 w-full px-4 py-3 rounded-md border text-sm font-display tracking-wider uppercase transition-colors ${
                    data.none
                      ? "border-primary text-white"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                  style={data.none ? { background: "var(--gradient-maroon)" } : { background: "oklch(1 0 0)" }}
                >
                  <span className="flex items-center justify-center gap-2">
                    {data.none && <Check size={14} />}
                    None — I don't need any of these
                  </span>
                </button>
              </div>
              <TextareaField
                label="Additional info"
                value={data.notes}
                onChange={update("notes")}
                placeholder="Stairs, piano, safe, parking, anything else we should know…"
              />
            </>
          )}
          {step === 3 && (
            <>
              <div className="glass-card p-4 text-sm text-muted-foreground space-y-1">
                <div className="font-display tracking-wider uppercase text-foreground mb-2">Review</div>
                <p>{data.name} · {data.phone}</p>
                <p>{data.email}</p>
                <p>Preferred contact: {data.contactPref}</p>
                <p>Hero discount: {data.heroGroup}</p>
                <p>Pickup ZIP: {data.zip} · Destination ZIP: {data.destZip}</p>
                <p>Move date: {data.date}</p>
                <p>Type: {data.size}</p>
                <p>Extras: {data.none ? "None" : data.extras.length ? data.extras.join(", ") : "None selected"}</p>
                {data.notes && <p className="pt-2 border-t border-border">Notes: {data.notes}</p>}
              </div>
              <p className="text-xs text-muted-foreground text-center">
                You can also text photos of your move to <a href="sms:9314341995" className="text-primary">(931) 434-1995</a>,
                or schedule a free in-home estimate when we speak.
              </p>
            </>
          )}

          <div className="flex gap-3 pt-2">
            {step > 0 && (
              <button type="button" onClick={() => setStep(step - 1)} className="btn-ghost-maroon flex-1">
                Back
              </button>
            )}
            <button type="submit" className="btn-liquid flex-1">
              {step < STEPS.length - 1 ? "Continue" : "Send My Quote"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-display tracking-[0.2em] uppercase text-muted-foreground mb-2">{label}</span>
      <input
        {...props}
        className="w-full bg-white border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
      />
    </label>
  );
}

function SelectField({ label, options, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-display tracking-[0.2em] uppercase text-muted-foreground mb-2">{label}</span>
      <select
        {...props}
        className="w-full bg-white border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-primary"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function TextareaField({ label, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-display tracking-[0.2em] uppercase text-muted-foreground mb-2">{label}</span>
      <textarea
        {...props}
        rows={4}
        className="w-full bg-white border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-primary resize-none"
      />
    </label>
  );
}
