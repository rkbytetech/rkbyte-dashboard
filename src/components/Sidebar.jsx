// components/Sidebar.jsx
export default function Sidebar() {
  return (
    <div className="w-64 bg-black border-r border-gray-800 p-5">
      <h1 className="text-2xl font-bold text-blue-500 mb-8">
        RKbyte
      </h1>

      <ul className="space-y-5 text-gray-300">
        <li className="hover:text-blue-400 cursor-pointer">Dashboard</li>
        <li className="hover:text-blue-400 cursor-pointer">Devices</li>
        <li className="hover:text-blue-400 cursor-pointer">Analytics</li>
        <li className="hover:text-blue-400 cursor-pointer">Settings</li>
      </ul>
    </div>
  );
}