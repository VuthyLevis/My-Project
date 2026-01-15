const List = ({ items = [] }) => {
  return (
    <ul className="space-y-3  text-sm">
        <span>{items?.[0]?.label ? "Free : ACCESSORY BUNDLE" : ""}</span>
      {items?.map((item, i) => (
        <li key={i} className="flex gap-x-3 mt-3">
          <span className="size-5 flex justify-center items-center rounded-full bg-blue-600 text-white dark:bg-blue-500 shrink-0">
            <svg
              className="shrink-0 size-3.5"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </span>
          <span className="text-gray-800 dark:text-white">
            {item.label || item}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default List;