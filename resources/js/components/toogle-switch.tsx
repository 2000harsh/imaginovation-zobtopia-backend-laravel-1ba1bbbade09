type ToggleSwitchProps = {
  enabled: boolean;
  onChange?: (enabled: boolean) => void;
};

export default function ToggleSwitch({ enabled, onChange }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => {
        if (onChange) onChange(!enabled);
      }}
      className={`relative inline-flex h-[31px] w-[51px] items-center rounded-full transition-colors duration-300 ${
        enabled ? 'bg-[#4C97FF]' : 'bg-black'
      }`}
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-300 ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}
