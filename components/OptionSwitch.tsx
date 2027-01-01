import { Switch } from "@headlessui/react";

export default function OptionSwitch({ label, checked, onChange }: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <Switch checked={checked} onChange={onChange} className="import-option-row">
      <span>{label}</span>
      <span className="import-option-switch" aria-hidden="true" />
    </Switch>
  );
}
