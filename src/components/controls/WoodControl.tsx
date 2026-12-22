import { Flame } from "lucide-react";

import { PanelSection, RangeControl } from "../common";

type WoodControlProps = {
  shading: number;
  darkness: number;
  onShadingChange: (value: number) => void;
  onDarknessChange: (value: number) => void;
};

export function WoodControl({
  shading,
  darkness,
  onShadingChange,
  onDarknessChange,
}: WoodControlProps) {
  return (
    <PanelSection title="Wood Burning">
      <div className="controlHint">
        <Flame size={14} />
        <span>Convert tones into burnable shading marks.</span>
      </div>

      <RangeControl
        label="Shading detail"
        value={shading}
        min={1}
        max={5}
        step={1}
        suffix="/5"
        onChange={onShadingChange}
      />

      <RangeControl
        label="Burn darkness"
        value={darkness}
        min={30}
        max={100}
        step={1}
        suffix="%"
        onChange={onDarknessChange}
      />
    </PanelSection>
  );
}
