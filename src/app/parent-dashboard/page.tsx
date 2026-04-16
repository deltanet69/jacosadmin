"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Receipt, CalendarCheck, FileSpreadsheet, AlertCircle, Clock, CheckCircle2 } from "lucide-react"
import Link from "next/link"

interface Registration {
  id: string
  student_name: string
  class_applied: string
  parent_name: string
  status: string
}

export default function ParentDashboardPage() {
  const [registration, setRegistration] = useState<Registration | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRegistration = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('registrations')
        .select('id, student_name, class_applied, parent_name, status')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      setRegistration(data || null)
      setLoading(false)
    }
    fetchRegistration()
  }, [])

  const isApproved = registration?.status === 'approved'
  const parentName = registration?.parent_name?.split(' ')[0] || 'Parent'
  const studentName = registration?.student_name || '—'
  const classApplied = registration?.class_applied || '—'

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-10 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 right-40 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-2xl">
          {loading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-8 w-64 bg-white/20 rounded-xl" />
              <div className="h-4 w-96 bg-white/10 rounded-lg" />
              <div className="h-12 w-52 bg-white/20 rounded-xl mt-4" />
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-extrabold tracking-tight">
                Welcome back, {parentName}!
              </h2>

              {isApproved ? (
                <>
                  <p className="text-blue-100 text-lg leading-relaxed">
                    Your admission for{" "}
                    <span className="font-bold text-white">{studentName}</span>{" "}
                    ({classApplied}) has been approved. Please complete the required
                    student data form to finish the registration process.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/parent-dashboard/student-form"
                      className="inline-flex items-center px-6 py-3 bg-white text-blue-700 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm cursor-pointer group"
                    >
                      <FileSpreadsheet className="w-5 h-5 mr-2 group-hover:-translate-y-0.5 transition-transform" />
                      Complete Required Form
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-blue-100 text-lg leading-relaxed">
                    Your admission for{" "}
                    <span className="font-bold text-white">{studentName}</span>{" "}
                    ({classApplied}) is currently being reviewed.
                  </p>

                  {/* Status Alert */}
                  <div className="flex items-start gap-3 bg-white/15 border border-white/25 rounded-2xl px-5 py-4 mt-2 backdrop-blur-sm">
                    <Clock className="w-5 h-5 text-yellow-300 mt-0.5 flex-shrink-0" />
                    <p className="text-white/90 text-sm font-medium leading-relaxed">
                      Registration on verification with admin, please wait.
                    </p>
                  </div>

                  {/* Disabled Button */}
                  <div className="pt-2">
                    <button
                      disabled
                      className="inline-flex items-center px-6 py-3 bg-white/30 text-white/60 rounded-xl font-bold cursor-not-allowed select-none border border-white/20"
                      title="Available after admission is approved"
                    >
                      <FileSpreadsheet className="w-5 h-5 mr-2" />
                      Complete Required Form
                    </button>
                    <p className="text-white/50 text-xs mt-2 ml-1">
                      This button will be enabled once your admission is approved.
                    </p>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Stats/Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Payment Status", value: "Verified", icon: Receipt, color: "text-emerald-600", bg: "bg-emerald-50", border: 'border-emerald-100', link: '/parent-dashboard/payment-history' },
          { title: "Attendance This Month", value: "100%", icon: CalendarCheck, color: "text-blue-600", bg: "bg-blue-50", border: 'border-blue-100', link: '/parent-dashboard/attendance' },
          { title: "Latest Report", value: "Available", icon: FileSpreadsheet, color: "text-purple-600", bg: "bg-purple-50", border: 'border-purple-100', link: '/parent-dashboard/student-report' },
        ].map(stat => (
          <Link key={stat.title} href={stat.link} className="block p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex items-center space-x-4">
              <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center border ${stat.border} group-hover:scale-105 transition-transform`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500">{stat.title}</p>
                <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Admission Status Card */}
      {!loading && registration && (
        <div className={`rounded-2xl p-6 flex items-start space-x-4 border ${
          isApproved
            ? 'bg-emerald-50 border-emerald-200'
            : 'bg-amber-50 border-amber-200'
        }`}>
          <div className={`p-2 rounded-xl ${isApproved ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
            {isApproved
              ? <CheckCircle2 className="w-6 h-6" />
              : <AlertCircle className="w-6 h-6" />
            }
          </div>
          <div>
            <h3 className={`font-bold ${isApproved ? 'text-emerald-900' : 'text-amber-900'}`}>
              {isApproved ? 'Admission Approved' : 'Admission Status Notice'}
            </h3>
            <p className={`mt-1 text-sm ${isApproved ? 'text-emerald-800' : 'text-amber-800'}`}>
              {isApproved
                ? 'Please make sure to fill out the student data form entirely via the "Complete Required Form" button above before August 15th.'
                : 'Your registration is currently under review by the admin team. You will be notified once your admission status is updated.'
              }
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
