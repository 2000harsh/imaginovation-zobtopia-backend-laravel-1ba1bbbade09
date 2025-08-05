
export default function ViewField({
    label,
    value,
    parentDivClass = "border border-[#464B53] py-3 px-5 rounded-full",
  }: {
    label: any;
    value?: any;
    parentDivClass?: any;
  }) {
    return (
      <div className={parentDivClass}>
        <label className="block text-xs font-teachers font-regular text-[#464B53]">
          {label}
        </label>
        <div className="">
          <span className="text-[#050506] text-sm font-teachers font-medium block w-full overflow-hidden">
            {value ?? "N/A"}
          </span>
        </div>
      </div>
    );
  }
