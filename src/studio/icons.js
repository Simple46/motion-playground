import {
  Award,
  Baby,
  BookOpen,
  Briefcase,
  Brush,
  Cake,
  Calendar,
  Camera,
  Car,
  ChefHat,
  Clock,
  Code,
  CreditCard,
  Dumbbell,
  Flower2,
  Gift,
  Globe,
  GraduationCap,
  Hammer,
  Heart,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Music,
  Package,
  Palette,
  PenTool,
  Phone,
  Scissors,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  ThumbsUp,
  Truck,
  Users,
  Utensils,
  Wallet,
  Wrench,
  Zap,
} from "lucide";
import { esc } from "./generator/escape";

const LIBRARY = {
  Award,
  Baby,
  BookOpen,
  Briefcase,
  Brush,
  Cake,
  Calendar,
  Camera,
  Car,
  ChefHat,
  Clock,
  Code,
  CreditCard,
  Dumbbell,
  Flower2,
  Gift,
  Globe,
  GraduationCap,
  Hammer,
  Heart,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Music,
  Package,
  Palette,
  PenTool,
  Phone,
  Scissors,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  ThumbsUp,
  Truck,
  Users,
  Utensils,
  Wallet,
  Wrench,
  Zap,
};

// Sun and Moon are used by the light and dark switch, not offered as card icons
export const ICON_NAMES = Object.keys(LIBRARY).filter(
  (name) => name !== "Sun" && name !== "Moon"
);

export const iconNodes = (name) => LIBRARY[name] ?? null;

const attrs = (obj) =>
  Object.entries(obj)
    .filter(([key]) => key !== "key")
    .map(([key, value]) => `${key}="${esc(value)}"`)
    .join(" ");

// An icon as plain SVG text, for the exported website
export function iconSvg(name, { size = 24, className = "" } = {}) {
  const nodes = LIBRARY[name];
  if (!nodes) return "";

  const body = nodes.map(([tagName, a]) => `<${tagName} ${attrs(a)}/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${className ? ` class="${className}"` : ""} aria-hidden="true">${body}</svg>`;
}
