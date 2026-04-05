// pages/Dashboard.jsx
import MainLayout from "../layout/MainLayout";

export default function Dashboard() {
  return (
    <MainLayout>
      <h2 className="text-2xl font-semibold mb-6">
        Dashboard
      </h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gray-900 p-5 rounded-xl">
          🌡 Temperature: 28°C
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          💧 pH: 7.2
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          ⚙ Motor: ON
        </div>
      </div>
    </MainLayout>
  );
}