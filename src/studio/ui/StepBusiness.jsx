import { FEELS, FONTS, PALETTES, RADII } from "../model";
import Coach from "./Coach";
import ImageField from "./ImageField";
import { Group, TextField } from "./Field";
import ToggleRow from "../../components/ui/ToggleRow";

function Choice({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl border p-3 text-left transition-colors ${
        active ? "border-accent" : "border-paper/10 hover:border-paper/30"
      }`}
    >
      {children}
    </button>
  );
}

export default function StepBusiness({ studio }) {
  const { project, setBusiness, setLook } = studio;
  const b = project.business;
  const look = project.look;

  return (
    <div className="space-y-5">
      <Coach title="Start with the basics">
        <p>
          This information is used across the whole site: the top bar, the contact section
          and the footer. You only type it once.
        </p>
        <p>Customers in Nigeria usually prefer WhatsApp, so add your number first.</p>
      </Coach>

      <Group title="Your business">
        <TextField
          label="Business name"
          value={b.name}
          onChange={(name) => setBusiness({ name })}
          maxLength={50}
        />
        <TextField
          label="One-line description"
          value={b.tagline}
          onChange={(tagline) => setBusiness({ tagline })}
          maxLength={90}
          hint="Shown in the browser tab and on Google, so say what you do."
        />
        <ImageField
          label="Logo (optional)"
          value={b.logo}
          onChange={(logo) => setBusiness({ logo })}
          keepAlpha
          hint="If you skip it, your business name is shown instead."
        />
      </Group>

      <Group title="How people reach you">
        <TextField
          label="WhatsApp number"
          value={b.whatsapp}
          onChange={(whatsapp) => setBusiness({ whatsapp })}
          inputMode="tel"
          placeholder="0803 123 4567"
          hint="Type it the way you normally do. We turn it into the right format for WhatsApp."
        />
        <TextField
          label="Phone number (if different)"
          value={b.phone}
          onChange={(phone) => setBusiness({ phone })}
          inputMode="tel"
        />
        <TextField
          label="Email"
          value={b.email}
          onChange={(email) => setBusiness({ email })}
          type="email"
        />
        <TextField
          label="Address"
          value={b.address}
          onChange={(address) => setBusiness({ address })}
          multiline
          rows={2}
        />
        <TextField
          label="Opening hours"
          value={b.hours}
          onChange={(hours) => setBusiness({ hours })}
          multiline
          rows={2}
          placeholder={"Mon to Sat: 8am to 6pm"}
        />
        <TextField
          label="Google Maps link"
          value={b.mapLink}
          onChange={(mapLink) => setBusiness({ mapLink })}
          hint="Open your location in Google Maps, tap Share, and paste the link here."
        />
        <TextField
          label="Instagram name"
          value={b.instagram}
          onChange={(instagram) => setBusiness({ instagram })}
          placeholder="@yourname"
        />
        <ToggleRow
          label="Floating WhatsApp button"
          hint="A round button that stays in the corner, so customers can message you from anywhere on the page."
          value={b.floatingWhatsapp}
          onChange={(floatingWhatsapp) => setBusiness({ floatingWhatsapp })}
        />
      </Group>

      <Group title="Colours and fonts">
        <div className="grid grid-cols-2 gap-2">
          {PALETTES.map((p) => (
            <Choice
              key={p.id}
              active={look.palette === p.id}
              onClick={() => setLook({ palette: p.id })}
            >
              <span className="mb-2 flex">
                {[p.bg, p.surface, p.accent].map((c) => (
                  <span
                    key={c}
                    style={{ background: c }}
                    className="-ml-1.5 h-6 w-6 rounded-full border border-paper/25 first:ml-0"
                  />
                ))}
              </span>
              <span className="text-sm font-bold">{p.name}</span>
            </Choice>
          ))}
        </div>

        <label className="flex items-center justify-between gap-3">
          <span>
            <span className="block text-sm font-bold">Your brand colour</span>
            <span className="text-xs text-paper/50">
              Used for buttons and highlights.
            </span>
          </span>
          <span className="flex items-center gap-2">
            {look.brand && (
              <button
                type="button"
                onClick={() => setLook({ brand: "" })}
                className="label hover:text-accent"
              >
                Reset
              </button>
            )}
            <input
              type="color"
              value={
                look.brand ||
                PALETTES.find((p) => p.id === look.palette)?.accent ||
                "#16a34a"
              }
              onChange={(e) => setLook({ brand: e.target.value })}
              className="h-10 w-14 cursor-pointer rounded-md border border-paper/20 bg-transparent p-0.5"
              aria-label="Brand colour"
            />
          </span>
        </label>

        <div className="space-y-2">
          <p className="text-sm font-bold">Font</p>
          {FONTS.map((f) => (
            <Choice
              key={f.id}
              active={look.font === f.id}
              onClick={() => setLook({ font: f.id })}
            >
              <span className="block text-sm font-bold">{f.name}</span>
              <span className="text-xs text-paper/50">{f.note}</span>
            </Choice>
          ))}
        </div>

        <div>
          <p className="mb-2 text-sm font-bold">Corners</p>
          <div className="grid grid-cols-3 gap-2">
            {RADII.map((r) => (
              <Choice
                key={r.id}
                active={look.radius === r.id}
                onClick={() => setLook({ radius: r.id })}
              >
                <span className="text-sm font-bold">{r.name}</span>
              </Choice>
            ))}
          </div>
        </div>

        <ToggleRow
          label='Show "Made with Motion Playground"'
          hint="A small credit in the footer. You can turn it off."
          value={b.credit}
          onChange={(credit) => setBusiness({ credit })}
        />
      </Group>

      {/* FEELS is used on the Motion step; imported here to keep the list in one place */}
      <input type="hidden" value={FEELS.length} readOnly />
    </div>
  );
}
