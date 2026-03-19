
// "use client";

// import { useState } from "react";
// import users from "./user";
// import SearchBar from "./Component/SearchBar";
// import UserCard from   "./Component/UseCard"; 

// export default function Page() {
//   const [search, setSearch] = useState("");

//   const filtered = users.filter((u) =>
//     u.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="p-6 bg-gray-900 min-h-screen">
      
//       {/* Page Title */}
//       <h1 className="text-2xl font-bold text-white mb-6 text-center">
//         Users Directory
//       </h1>

//       {/* Search Bar */}
//       <div className="max-w-md mx-auto mb-6">
//         <SearchBar search={search} setSearch={setSearch} />
//       </div>

//       {/* Users Grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
//         {filtered.map((u) => (
//           <UserCard key={u.id} user={u} />
//         ))}
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import users from "./user";
import SearchBar from "./Component/SearchBar";
import UserCard from   "./Component/UseCard"; 

export default function Page() {
  const [search, setSearch] = useState("");

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-white min-h-screen">
      
      {/* Page Title */}
      <h1 className="text-2xl font-bold  text-black mb-6 text-center">
        Users Directory
      </h1>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-6">
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filtered.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}