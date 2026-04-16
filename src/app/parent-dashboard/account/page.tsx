"use client"
import { UploadCloud } from "lucide-react"

export default function AccountManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Account Management</h2>
        <p className="text-gray-500 mt-1">Manage your profile and submit required student documents.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Profile Details</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700">Parent Name</label>
              <input type="text" disabled defaultValue="John Doe" className="w-full mt-1.5 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Student Name</label>
              <input type="text" disabled defaultValue="Jane Doe" className="w-full mt-1.5 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Email Address</label>
              <input type="email" disabled defaultValue="john@example.com" className="w-full mt-1.5 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl" />
            </div>
            <button className="w-full bg-blue-600 text-white px-4 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
              Request Info Update
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Required Documents</h3>
          <div className="space-y-4">
            <div className="p-4 border border-blue-100 bg-blue-50/50 rounded-2xl">
              <h4 className="font-semibold text-blue-900">Student Complete Form</h4>
              <p className="text-sm text-blue-700/80 mt-1 mb-3">Please upload the filled formulary PDF.</p>
              <button className="flex items-center justify-center w-full py-2.5 bg-white border border-blue-200 text-blue-600 font-medium rounded-xl hover:bg-blue-50 transition">
                <UploadCloud className="w-4 h-4 mr-2" /> Upload File
              </button>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-2xl">
              <h4 className="font-semibold text-gray-800">Family Card (Kartu Keluarga)</h4>
              <button className="flex items-center justify-center w-full py-2.5 bg-gray-50 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-100 mt-3 transition">
                <UploadCloud className="w-4 h-4 mr-2" /> Upload File
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
