import { buttons1 } from "../buttons-1";
import { Glow } from "./Glow/Glow";
import { TextRoll } from "./TextRoll/TextRoll";
import { Expand } from "./Expand/Expand";
import { GradientBorder } from "./GradientBorder/GradientBorder";
import { Spotlight } from "./Spotlight/Spotlight";
import { Soft } from "./Soft/Soft";
import { Toggle } from "./Toggle/Toggle";
import { ThemeSwitch } from "./ThemeSwitch/ThemeSwitch";
import { Follow } from "./Follow/Follow";
import { AddToCart } from "./AddToCart/AddToCart";
import { Send } from "./Send/Send";
import { Confetti } from "./Confetti/Confetti";
import { Notify } from "./Notify/Notify";

export const buttons2 = {
  ...buttons1,
  slug: "buttons-2",
  title: "25 React Buttons",
  volume: "Part 02",
  columns: 5,
  snippetScale: 0.66,
  labelSize: 16,
  items: [
    ...buttons1.items,
    { label: "Glow", component: Glow },
    { label: "Text Roll", component: TextRoll },
    { label: "Expand", component: Expand },
    { label: "Gradient Border", component: GradientBorder },
    { label: "Spotlight", component: Spotlight, wander: true },
    { label: "Soft", component: Soft, hold: 600 },
    { label: "Toggle", component: Toggle, hold: 400 },
    { label: "Theme Switch", component: ThemeSwitch },
    { label: "Follow", component: Follow },
    { label: "Add to Cart", component: AddToCart },
    { label: "Send", component: Send },
    { label: "Confetti", component: Confetti },
    { label: "Notify", component: Notify },
  ],
};
