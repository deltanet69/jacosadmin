import Link from "next/link";
import { Users, GraduationCap, ArrowRight } from "lucide-react";

export default function LoginSelectionPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-amber-100/50 blur-3xl" />
      </div>

      <div className="max-w-4xl w-full space-y-12 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Welcome to Jacos Portal
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Please select your role to continue logging in to your account.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Parent Card */}
          <Link 
            href="/jacos-login/parent"
            className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-inner mx-auto relative z-10 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">Parent</h2>
            <p className="text-slate-600 mb-8 relative z-10">
              Access your child's academic reports, payment history, and attendance records.
            </p>
            <div className="mt-auto w-full flex items-center justify-center text-blue-600 font-semibold relative z-10 group-hover:text-blue-700">
              Continue as Parent <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Student Card */}
          <Link 
            href="/jacos-login/student"
            className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200 hover:shadow-xl hover:border-amber-200 transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-6 shadow-inner mx-auto relative z-10 group-hover:scale-110 transition-transform duration-300">
              <GraduationCap className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">Student</h2>
            <p className="text-slate-600 mb-8 relative z-10">
              Access your coursework, assignments, timetable, and personal dashboard.
            </p>
            <div className="mt-auto w-full flex items-center justify-center text-amber-600 font-semibold relative z-10 group-hover:text-amber-700">
              Continue as Student <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
