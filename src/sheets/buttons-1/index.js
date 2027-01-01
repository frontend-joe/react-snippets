import { PressDown } from "./PressDown/PressDown";
import { Ripple } from "./Ripple/Ripple";
import { Jelly } from "./Jelly/Jelly";
import { Magnetic } from "./Magnetic/Magnetic";
import { FillSweep } from "./FillSweep/FillSweep";
import { BorderDraw } from "./BorderDraw/BorderDraw";
import { Shine } from "./Shine/Shine";
import { ArrowSlide } from "./ArrowSlide/ArrowSlide";
import { Submit } from "./Submit/Submit";
import { HoldToConfirm } from "./HoldToConfirm/HoldToConfirm";
import { Like } from "./Like/Like";
import { Copy } from "./Copy/Copy";

export const buttons1 = {
  slug: "buttons-1",
  title: "12 React Buttons",
  kicker: "react-snippets",
  volume: "Part 01",
  keyword: "Buttons",
  format: "portrait",
  columns: 3,
  theme: {
    bg: "#ffffff",
    tile: "#f2f0f7",
    ink: "#16151c",
    muted: "#8a869a",
    line: "#dcd8e6",
    accent: "#8f44fd",
  },
  darkTheme: {
    bg: "#121117",
    tile: "#1c1b22",
    ink: "#f5f3f9",
    muted: "#8a869a",
    line: "#2a2833",
    accent: "#c4a8ff",
  },
  demo: { cycle: 5200, stagger: 380 },
  items: [
    { label: "Press Down", component: PressDown },
    { label: "Ripple", component: Ripple },
    { label: "Jelly", component: Jelly },
    { label: "Magnetic", component: Magnetic },
    { label: "Fill Sweep", component: FillSweep },
    { label: "Border Draw", component: BorderDraw },
    { label: "Shine", component: Shine },
    { label: "Arrow Slide", component: ArrowSlide },
    { label: "Loading", component: Submit },
    { label: "Hold to Confirm", component: HoldToConfirm, hold: 1300 },
    { label: "Like", component: Like },
    { label: "Copy", component: Copy },
  ],
};
