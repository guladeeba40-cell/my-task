// export default function SearchBar({ search, setSearch }) {
//   return (
//     <input
//       type="text"
//       placeholder="Search..."
//       value={search}
//       onChange={(e) => setSearch(e.target.value)}
//       className="border p-2"
//     />
//   );
// }
export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="
      w-full
        px-4
        py-3
        border
        border-gray-300
        rounded-lg
        shadow-sm
        text-black         /* 🔹 This makes typed text black */
        placeholder-gray-400
        focus:outline-none
        focus:ring-2
        focus:ring-blackS
        focus:border-black
        transition
        duration-200
      "
    
    />
  );
}
