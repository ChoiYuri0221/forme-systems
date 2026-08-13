import type { ReactNode } from "react";
import "./forme.css";
import { FormeExperience } from "./forme-experience";
import { FormeFooter } from "./forme-footer";

export function FormePageShell({ children }: { children: ReactNode }) {
  return <div className="forme-site forme-subpage" id="top"><FormeExperience />{children}<FormeFooter /></div>;
}
