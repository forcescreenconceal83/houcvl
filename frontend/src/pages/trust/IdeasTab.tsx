// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { SkillTrendPanel } from "../../components/discover/SkillTrendPanel";
import { TypeNumbers } from "./TypeNumbers";

/** Discover picks: the verdict numbers, then the existing prediction-skill view. */
export function IdeasTab() {
  return (
    <div className="space-y-4">
      <TypeNumbers type="ideas" />
      <SkillTrendPanel />
    </div>
  );
}
