import React from "react";
import Select, { Props as SelectProps, GroupBase, StylesConfig, FilterOptionOption } from "react-select";

type OptionType = {
  label: string;
  value: string;
};

interface CustomSelectProps
  extends SelectProps<OptionType, boolean, GroupBase<OptionType>> {
  label?: string;
  error?: string;
  className?: string;
  isMulti?: boolean; // Optional
}

const customStyles: StylesConfig<OptionType, boolean> = {
  control: (base) => ({
    ...base,
    borderRadius: 9999,
    borderColor: "#9197A1",
    backgroundColor: "#f9f9f9",
    boxShadow: "none",
    padding: "6px 12px",
    minHeight: "56px",
    fontSize: "14px",
    fontWeight: 500,
    "&:hover": {
      borderColor: "#767D89",
    },
  }),
  placeholder: (base) => ({
    ...base,
    color: "#737373",
    fontWeight: 500,
    fontSize: "14px",
    fontFamily: "inherit", // Match rest of UI
  }),
  singleValue: (base) => ({
    ...base,
    color: "#737373",
    fontWeight: 500,
    fontSize: "14px",
    fontFamily: "inherit",
  }),
  option: (base, state) => ({
    ...base,
    fontSize: "12px",
    fontWeight: 500,
    borderRadius: '20px',
    color: state.isFocused ? "#F17B00" : "#737373",
    backgroundColor: state.isSelected
      ? "#f1f1f1"
      : state.isFocused
      ? "#f1f1f1"
      : "#fff",
    cursor: "pointer",
  }),
  menu: (base) => ({
    ...base,
    borderRadius: 0,
    paddingTop: 0,
    paddingBottom: 0,
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
    pointerEvents: "auto",
  }),
  menuList: (base) => ({
  ...base,
  maxHeight: "105px",
  overflowY: "auto",
  WebkitOverflowScrolling: "touch",
}),
  dropdownIndicator: (base) => ({
    ...base,
    color: "#C0C0C0",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  clearIndicator: (base) => ({
    ...base,
    color: "#A0A0A0",
    padding: 4,
  }),
};

const filterOption = (
  option: FilterOptionOption<OptionType>,
  inputValue: string
) => {
  return option.label.toLowerCase().includes(inputValue.toLowerCase());
};

const Select2: React.FC<CustomSelectProps> = ({
  label,
  error,
  className,
  isMulti = false,
  ...props
}) => {
  return (
    <div className={className}>
      {label && <label className="block mb-2 font-bold text-black hover:text-red-600">{label}</label>}
      <Select
        {...props}
        isMulti={isMulti}
        styles={customStyles}
        filterOption={filterOption}
        classNamePrefix="select"
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Select2;
