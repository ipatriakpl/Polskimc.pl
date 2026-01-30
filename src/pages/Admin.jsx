import AdminStats from "../components/AdminStats";
import Navbar from "../components/Navbar";

export default function Admin() {
  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      <Navbar />

      <main className="max-w-6xl mx-auto p-10">
        <h1 className="text-4xl font-extrabold mb-8">
          Panel administratora
        </h1>

        <AdminStats />
      </main>
    </div>
  );
}
