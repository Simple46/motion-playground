import ToggleRow from "../../components/ui/ToggleRow";
import Coach from "./Coach";
import ImageField from "./ImageField";
import { Group, TextField } from "./Field";

export default function StepBusiness({ studio }) {
  const { project, setBusiness } = studio;
  const b = project.business;

  return (
    <div className="space-y-5">
      <Coach title="Start with the basics">
        <p>
          This information is used across the whole site: the top bar, the contact section
          and the footer. You only type it once.
        </p>
        <p>
          Customers in Nigeria usually prefer WhatsApp, so add your number first. Colours,
          fonts and spacing are in the next step, Style.
        </p>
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

      <Group title="Footer">
        <ToggleRow
          label='Show "Made with Motion Playground"'
          hint="A small credit in the footer. You can turn it off."
          value={b.credit}
          onChange={(credit) => setBusiness({ credit })}
        />
      </Group>
    </div>
  );
}
