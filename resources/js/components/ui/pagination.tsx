import { Link } from "@inertiajs/react";

export default function Pagination({
  links,
  statePreserve = false,
}: {
  links: any;
  statePreserve?: boolean;
}) {
  return (
    <>
      {links?.length >= 3 && (
        <div className="flex flex-wrap items-center justify-center mt-8 gap-2">
          {links.map((link: any, key: number) =>
            link.url ? (
              <Link
                key={key}
                href={link.url}
                className={`px-4 h-10 min-w-[40px] text-sm rounded-md border transition-all duration-200 border-0 border-b-3 border-[#9197A1] font-semibold inline-flex justify-center items-center
                  ${
                    link.active
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-white"
                  }`}
                preserveScroll
                preserveState={statePreserve}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ) : (
              <span
                key={key}
                className="bg-secondary text-secondary-foreground border-0 px-4 h-10 min-w-[40px] text-sm font-semibold flex items-center justify-center rounded-md border-b-3 border-[#9197A1] cursor-not-allowed opacity-60"
                dangerouslySetInnerHTML={{ __html: link.label }}
              >
              </span>
            )
          )}
        </div>
      )}
    </>
  );
}
