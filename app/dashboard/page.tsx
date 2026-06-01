export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8">
        NGO Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">
            Total Donations
          </h2>

          <p className="text-4xl mt-4">120</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">
            Total Requests
          </h2>

          <p className="text-4xl mt-4">80</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">
            Distributions
          </h2>

          <p className="text-4xl mt-4">60</p>
        </div>
      </div>
    </div>
  );
}