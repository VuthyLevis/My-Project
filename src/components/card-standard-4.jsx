import { RainbowButton } from "@/components/ui/rainbow-button";
import { WordRotate } from "@/components/ui/word-rotate";

const CardDemo = ({ name, description, price, image, item = [] }) => {
  return (
    <div className="group flex h-full flex-row overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-900/50 md:flex-col">

      {/* IMAGE */}
      <div className="relative flex w-32 shrink-0 items-center justify-center overflow-hidden border-r border-border bg-white p-3 sm:w-40 dark:border-slate-800 md:h-44 md:w-full md:border-b md:border-r-0 md:p-4">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-50/50 to-transparent opacity-50" />
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* CONTENT */}
      <div className="flex min-w-0 grow flex-col">
        <div className="flex grow flex-col gap-2 p-3 md:p-4">

          {/* TAGS */}
          <div className="flex flex-wrap gap-2">
            {item.map((value, index) => (
              <span
                key={index}
                style={{ fontFamily: "'Kantumruy Pro', sans-serif" }}
                className="inline-flex w-fit truncate rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[9px] font-bold tracking-wider text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {typeof value === "string" ? value : value.label}
              </span>
            ))}
          </div>

          {/* NAME */}
          <h3 className="line-clamp-2 text-base font-bold leading-tight transition-colors group-hover:text-red-600 dark:group-hover:text-red-400 md:text-lg">
            {name}
          </h3>

          {/* DESCRIPTION */}
          <p className="line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>

        {/* BUTTON */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border bg-slate-50/50 px-3 py-2 text-xs dark:bg-slate-800/50 md:px-4 md:py-3">
          <a
            href="https://t.me/vuthy_levis"
            target="_blank"
            rel="noreferrer"
            className="w-full flex justify-center items-center"
          >
            <RainbowButton
              className="w-[90%] rounded-full px-6 py-2 font-bold sm:text-base"
              style={{ fontFamily: "'Kantumruy Pro', sans-serif" }}
            >
              <WordRotate
                className="font-bold"
                words={[
                  "ទិញឥឡូវ",
                  price ? `$ ${price}` : "ឆាប់ៗនេះ !!!",
                ]}
              />
            </RainbowButton>
          </a>
        </div>
      </div>
    </div>
  );
};

export default CardDemo;
