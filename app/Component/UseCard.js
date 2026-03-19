// export default function UserCard({ user }) {
//   return (
//     <div className="border p-3 w-40">
//       <h3>{user.name}</h3>
//       <p>{user.email}</p>
//     </div>
//   );
// }
export default function UserCard({ user }) {
  return (
    <div className="bg-white shadow-md  rounded-lg p-4 w-20hover:shadow-xl grid-6 transition-shadow duration-300">
      <h3 className="text-lg font-semibold text-gray-800 mb-1">{user.name}</h3>
      <p className="text-sm text-gray-500">{user.email}</p>
    </div>
  );
}