import React from "react"
import { Calendar, ChevronDown } from "lucide-react"

interface Step1Props {
  formData: {
    parentName: string
    email: string
    phone: string
    address: string
    studentName: string
    dob: string
    classApplied: string
  }
  setFormData: React.Dispatch<React.SetStateAction<any>>
  handleNext: () => void
  handleCancel: () => void
}

export default function Step1Registration({
  formData,
  setFormData,
  handleNext,
  handleCancel
}: Step1Props) {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div>
        <h2 className="text-[19px] font-bold text-gray-900 mb-5">Parent / Guardian Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-600">Parent / Guardian Name</label>
            <input
              type="text"
              value={formData.parentName}
              onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
              placeholder="John Doe"
              className="w-full bg-white border border-gray-300 rounded-[14px] px-4 py-3 focus:outline-none focus:border-[#0c1839] focus:ring-1 focus:ring-[#0c1839] text-gray-800"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-600">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="example@email.com"
              className="w-full bg-white border border-gray-300 rounded-[14px] px-4 py-3 focus:outline-none focus:border-[#0c1839] focus:ring-1 focus:ring-[#0c1839] text-gray-800"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-600">No. Telephone (WA)</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+62 812763212"
              className="w-full bg-white border border-gray-300 rounded-[14px] px-4 py-3 focus:outline-none focus:border-[#0c1839] focus:ring-1 focus:ring-[#0c1839] text-gray-800"
            />
          </div>
          <div className="md:col-span-3 space-y-1.5">
            <label className="text-sm font-semibold text-gray-600">Address Details</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Duren sawit, east jakarta, DKI Jakarta"
              className="w-full bg-white border border-gray-300 rounded-[14px] px-4 py-3 focus:outline-none focus:border-[#0c1839] focus:ring-1 focus:ring-[#0c1839] text-gray-800"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-[19px] font-bold text-gray-900 mb-5">Student Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-600">Student's Name</label>
            <input
              type="text"
              value={formData.studentName}
              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              placeholder="John Doe"
              className="w-full bg-white border border-gray-300 rounded-[14px] px-4 py-3 focus:outline-none focus:border-[#0c1839] focus:ring-1 focus:ring-[#0c1839] text-gray-800"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-600">Date of Birth</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-[14px] pl-11 pr-4 py-3 focus:outline-none focus:border-[#0c1839] focus:ring-1 focus:ring-[#0c1839] text-gray-800 appearance-none min-h-[48px]"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-600">Class Applied For</label>
            <div className="relative">
              <select
                value={formData.classApplied}
                onChange={(e) => setFormData({ ...formData, classApplied: e.target.value })}
                className={`w-full bg-white border border-gray-300 rounded-[14px] px-4 py-3 pr-11 focus:outline-none focus:border-[#0c1839] focus:ring-1 focus:ring-[#0c1839] cursor-pointer appearance-none min-h-[48px] ${formData.classApplied ? 'text-gray-800' : 'text-gray-400'}`}
              >
                <option value="" disabled hidden>Select class</option>
                <option value="Preschool P1">Preschool P1</option>
                <option value="Preschool P2">Preschool P2</option>
                <option value="Kindergarten K1">Kindergarten K1</option>
                <option value="Kindergarten K2">Kindergarten K2</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-6 pt-4 pb-12">
        <button 
          onClick={handleNext} 
          disabled={!formData.parentName || !formData.studentName} 
          className="bg-[#0c1839] text-white px-10 py-3 rounded-full font-bold hover:bg-[#15275e] transition-colors disabled:opacity-50 text-sm"
        >
          Next
        </button>
        <button onClick={handleCancel} className="text-red-500 font-bold hover:text-red-600 text-sm focus:outline-none">
          Cancel
        </button>
      </div>
    </div>
  )
}
