'use client'

export default function AdminDashboard() {

  // Placeholder - in real app, add API routes for admin to fetch users/pets/reports

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-purple-800 mb-10">Admin Dashboard</h1>
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl mb-4">User Management</h2>
          <p>Feature ready for implementation</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl mb-4">Pet Verification & Reports</h2>
          <p>Moderation panel ready</p>
        </div>
      </div>
    </div>
  )
}
