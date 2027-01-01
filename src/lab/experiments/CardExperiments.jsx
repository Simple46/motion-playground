import CardPlayer from "../../cards/CardPlayer";
import { THEMES, sampleCard } from "../../cards/occasions";

// The Lab version of each card, with a sample name and message.
// The small previews in the grid play by themselves and stay silent.
function CardLab({ occasion, colour = 1, demo = false }) {
  const theme = THEMES[Math.min(THEMES.length, Math.max(1, colour)) - 1].id;
  return (
    <CardPlayer
      key={`${occasion}-${colour}`}
      card={{ ...sampleCard(occasion), theme }}
      mode={demo ? "demo" : "view"}
    />
  );
}

export const BirthdayCardLab = (props) => <CardLab occasion="birthday" {...props} />;
export const NewYearCardLab = (props) => <CardLab occasion="newyear" {...props} />;
export const EidCardLab = (props) => <CardLab occasion="eid" {...props} />;
export const GraduationCardLab = (props) => <CardLab occasion="graduation" {...props} />;
export const ThanksCardLab = (props) => <CardLab occasion="thanks" {...props} />;
