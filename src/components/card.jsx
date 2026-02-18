// Filter products function - reusable across all components
export const filterProducts = (products, category) => {
  if (!category || category === "all") return products;
  return products.filter((product) => product.category === category);
};

const CategoryCard = ({ onFilterChange, selectedCategory = "all" }) => {
  const handleCategoryClick = (categoryId) => {
    if (onFilterChange) {
      onFilterChange(categoryId);
    }
  };

  return (
    <div className="relative w-[calc(100%+2rem)] -mx-4 md:w-full md:mx-auto md:max-w-7xl" style={{ fontFamily: "'Kantumruy Pro', sans-serif" }}>
      <div className="flex flex-wrap justify-center  md:flex-wrap items-center md:justify-center gap-2 overflow-x-auto md:overflow-visible py-3 sm:py-4 md:py-5 px-0 md:px-0 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <button onClick={() => handleCategoryClick("all")} className={selectedCategory === "all" ? "group cursor-pointer shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 ml-3 sm:ml-4 md:ml-0 bg-[#388155] ring-[#388155] dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg shadow-slate-900/20 scale-105 ring-2 dark:ring-slate-100" : "group shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 ml-3 sm:ml-4 md:ml-0 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
            stroke="currentColor" strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="lucide lucide-layout-grid w-3 h-3 sm:w-4 sm:h-4">
            <rect width="7" height="7" x="3" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
          </svg>
          <div className="w-px h-2.5 sm:h-3 bg-white/30 dark:bg-black/30" />
          All
        </button>
        <button onClick={() => handleCategoryClick("mouse")} className={selectedCategory === "mouse" ? "group cursor-pointer shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-[#388155] text-white scale-105 ring-2 ring-[#388155]" : "group shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mouse-icon lucide-mouse w-3 h-3 sm:w-4 sm:h-4">
            <rect x="5" y="2" width="14" height="20" rx="7"/>
            <path d="M12 6v4"/>
          </svg>
          <div className="w-px h-2.5 sm:h-3 bg-slate-200 dark:bg-slate-700" />
          Mouse
        </button>
        <button onClick={() => handleCategoryClick("keyboard")} className={selectedCategory === "keyboard" ? "group cursor-pointer shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-[#388155] text-white scale-105 ring-2 ring-[#388155]" : "group shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-keyboard-icon lucide-keyboard w-3 h-3 sm:w-4 sm:h-4">
            <path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/>
            <path d="M6 8h.01"/>
            <path d="M7 16h10"/><path d="M8 12h.01"/>
            <rect width="20" height="16" x="2" y="4" rx="2"/>
          </svg>
          <div className="w-px h-2.5 sm:h-3 bg-slate-200 dark:bg-slate-700" />
          Keyboard
        </button>

        <button onClick={() => handleCategoryClick("headset")} className={selectedCategory === "headset" ? "group cursor-pointer shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-[#388155] text-white scale-105 ring-2 ring-[#388155]" : "group shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-headset-icon lucide-headset w-3 h-3 sm:w-4 sm:h-4">
            <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/>
            <path d="M21 16v2a4 4 0 0 1-4 4h-5"/>
          </svg>
          <div className="w-px h-2.5 sm:h-3 bg-slate-200 dark:bg-slate-700" />
          Headset
        </button>
        <button onClick={() => handleCategoryClick("controller")} className={selectedCategory === "controller" ? "group cursor-pointer shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-[#388155] text-white scale-105 ring-2 ring-[#388155]" : "group shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-gamepad2-icon lucide-gamepad-2 w-3 h-3 sm:w-4 sm:h-4">
            <line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/>
            <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>
          </svg>
          <div className="w-px h-2.5 sm:h-3 bg-slate-200 dark:bg-slate-700" />
          Controller
        </button>

        <button onClick={() => handleCategoryClick("microphone")} className={selectedCategory === "microphone" ? "group cursor-pointer shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-[#388155] text-white scale-105 ring-2 ring-[#388155]" : "group shrink-0 pl-3 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mic-icon lucide-mic w-3 h-3 sm:w-4 sm:h-4">
            <path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>
          </svg>
          <div className="w-px h-2.5 sm:h-3 bg-slate-200 dark:bg-slate-700" />
          Microphone
        </button>
      </div>
    </div>
  );
};

export default CategoryCard;
