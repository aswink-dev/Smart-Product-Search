import { FiSearch } from "react-icons/fi";

function SearchBar({ value, onChange }) {
  return (
    <div className="max-w-2xl mx-auto mb-10">
      <div className="relative">
        <FiSearch
          size={20}
          className="absolute left-5 top-1/2 -translate-y-1/2 z-50 text-gray-400 dark:text-gray-500"
        />
        <input
          type="text"
          placeholder="Search for products..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            w-full
            rounded-2xl
            border
            border-gray-200
            bg-white/80
            py-4
            pl-14
            pr-5
            text-gray-800
            text-lg
            shadow-lg
            backdrop-blur-md
            outline-none
            transition-all
            duration-300
            placeholder:text-gray-400
            focus:border-indigo-500
            focus:ring-4
            focus:ring-indigo-100
            dark:bg-gray-900
            dark:border-gray-700
            dark:text-white
            dark:placeholder:text-gray-500
            dark:focus:ring-indigo-900/40
          "
        />
      </div>
    </div>
  );
}

export default SearchBar;
