import Tippy from "@tippyjs/react";
import { useEffect, useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Radio, RadioGroup, Transition } from "@headlessui/react";
import { IconMoon, IconSettings, IconSun, IconX } from "@tabler/icons-react";
import OptionSwitch from "./OptionSwitch";

const themes = [
  { value: "dark", label: "Dark", Icon: IconMoon },
  { value: "light", label: "Light", Icon: IconSun },
] as const;

type Theme = (typeof themes)[number]["value"];

export function SettingsDialog({ open, onClose, showDebug = false }: {
  open: boolean;
  onClose: () => void;
  showDebug?: boolean;
}) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [debug, setDebug] = useState(false);

  useEffect(() => {
    if (!open) return;

    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    if (showDebug) setDebug(localStorage.getItem("debug") === "true");
  }, [open, showDebug]);

  function changeTheme(value: Theme) {
    document.documentElement.classList.toggle("dark", value === "dark");
    localStorage.setItem("theme", value);
    setTheme(value);
  }

  return (
    <Transition show={open} leave="transition-opacity duration-150" leaveFrom="opacity-100" leaveTo="opacity-0">
      <Dialog onClose={onClose} className="fixed inset-0 z-[999999] overflow-y-auto">
        <div className="flex min-h-dvh items-center justify-center p-3 sm:p-5">
          <DialogBackdrop className="fixed inset-0 bg-black/55 backdrop-blur-xs" />
          <DialogPanel className="import-options-panel settings-panel relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-md flex-col overflow-hidden">
            <header className="settings-panel-header flex shrink-0 items-center justify-between gap-2 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="settings-panel-icon"><IconSettings size={19} aria-hidden="true" /></span>
                <DialogTitle className="text-xl font-semibold tracking-tight">Settings</DialogTitle>
              </div>
              <button type="button" className="home-nav-action settings-close" onClick={onClose} aria-label="Close settings">
                <IconX size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="min-h-0 space-y-3 overflow-y-auto px-4 pb-4 pt-1 sm:px-5">
              <div className="import-option-group space-y-2 px-3 py-3">
                <p className="text-sm font-semibold">Appearance</p>
                <RadioGroup value={theme} onChange={changeTheme} aria-label="Color theme" className="settings-theme-options">
                  {themes.map(({ value, label, Icon }) => (
                    <Radio key={value} value={value} className="settings-theme-option">
                      <Icon size={18} aria-hidden="true" />
                      {label}
                    </Radio>
                  ))}
                </RadioGroup>
              </div>
              <div className="import-option-group">
                <div className="import-option-row">
                  <span>Language</span>
                  <span className="settings-current-value">English</span>
                </div>
                {showDebug && (
                  <OptionSwitch
                    label="Debug mode"
                    checked={debug}
                    onChange={(enabled) => {
                      localStorage.setItem("debug", String(enabled));
                      setDebug(enabled);
                    }}
                  />
                )}
              </div>
            </div>

            <footer className="flex shrink-0 justify-end border-t border-[var(--dashboard-border)] px-4 py-3 sm:px-5">
              <button type="button" className="dashboard-action" onClick={onClose}>Done</button>
            </footer>
          </DialogPanel>
        </div>
      </Dialog>
    </Transition>
  );
}

export default function Settings() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SettingsDialog open={open} onClose={() => setOpen(false)} />
      <Tippy content="Settings" animation="scale">
        <button
          type="button"
          className="dashboard-action dashboard-action-secondary"
          aria-label="Settings"
          onClick={() => setOpen(true)}
        >
          <IconSettings size={22} aria-hidden="true" />
        </button>
      </Tippy>
    </>
  );
}
