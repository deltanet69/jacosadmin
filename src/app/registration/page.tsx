"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { createClient } from "../../lib/supabase/client"
import Step1Registration from "./components/Step1Registration"
import Step2Declaration from "./components/Step2Declaration"
import Step3Payment from "./components/Step3Payment"

import { submitRegistrationForm } from "./actions"

export default function AdmissionPage() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    address: '',
    studentName: '',
    dob: '',
    classApplied: ''
  })

  const [agreement, setAgreement] = useState<boolean>(false)
  const [bankTarget, setBankTarget] = useState<'BNI' | 'BCA'>('BNI')
  const [uniqueCode] = useState(() => Math.floor(Math.random() * 900) + 100)
  const basePrice = 1000000
  const totalPayment = basePrice + uniqueCode
  const [finished, setFinished] = useState<string | false>(false)

  const handleNext = () => setStep(s => s + 1)
  const handlePrev = () => setStep(s => s - 1)
  const handleCancel = () => {
    // Optional functionality for cancel
    console.log("Cancelled")
  }

  const toggleAgreement = () => setAgreement(!agreement)

  const submitApplication = async () => {
    setLoading(true)

    // Submit to server action (which inserts to DB and sends email)
    const result = await submitRegistrationForm({
      ...formData,
      declarationAgreed: agreement,
      paymentBank: bankTarget,
      uniqueCode,
      totalPayment
    })

    setLoading(false)
    if (result.success) {
      setFinished(result.data.payment_slug)
    } else {
      alert("Error submitting application: " + result.error)
    }
  }

  if (finished) {
    return (
      <div className="max-w-7xl mx-auto mt-12 bg-white p-10 rounded-3xl shadow-xl border border-gray-100 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-800 mb-3 tracking-tight">Registration Submitted!</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Thank you for registering. We have sent an email with a <b>24-Hour limited</b> secure upload link.
          You can also proceed to the upload page directly right now by clicking the button below.
        </p>
        <button className="bg-[#0c1839] text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-md" onClick={() => window.location.href = `/registration/payment/${finished}`}>
          Upload Proof of Payment
        </button>
      </div>
    )
  }

  return (
    <div className="w-full max-w-7xl relative">
      {/* Banner */}
      <div className="bg-[#0c1839] rounded-[24px] md:rounded-[32px] p-8 md:p-12 mb-10 shadow-xl relative overflow-hidden flex flex-col justify-between">
        <div className="z-10 text-white w-full md:w-2/3">
          <h1 className="text-3xl md:text-[32px] font-semibold mb-2">Online Admission</h1>
          <p className="text-md text-gray-200 mb-12">Jakarta Cosmopolite Islamic School</p>

          <div className="flex flex-wrap items-center gap-y-4 text-[13px] font-medium text-gray-400">
            <div className={`flex items-center ${step >= 1 ? 'text-white' : ''}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 text-xs font-bold ${step >= 1 ? 'bg-white text-[#0B1A3A]' : 'bg-gray-700 text-gray-400'}`}>1</span>
              Registration Information
            </div>
            <div className="w-8 md:w-16 h-[1px] bg-gray-600 mx-3 md:mx-4 hidden sm:block"></div>
            <div className={`flex items-center ${step >= 2 ? 'text-white' : ''}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 text-xs font-bold ${step >= 2 ? 'bg-white text-[#0B1A3A]' : 'bg-gray-700 text-gray-400'}`}>2</span>
              Declaration Agreement
            </div>
            <div className="w-8 md:w-16 h-[1px] bg-gray-600 mx-3 md:mx-4 hidden sm:block"></div>
            <div className={`flex items-center ${step >= 3 ? 'text-white' : ''}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 text-xs font-bold ${step >= 3 ? 'bg-white text-[#0B1A3A]' : 'bg-gray-700 text-gray-400'}`}>3</span>
              Payment
            </div>
          </div>
        </div>

        {/* Illustration placeholder */}
        <div className="absolute right-8 bottom-0 top-0 w-1/3 text-white hidden md:flex flex-col items-center justify-center pointer-events-none">
          <img src="/student-illustration.png" alt="" className="h-[200px] object-contain" onError={(e) => { e.currentTarget.style.display = 'none' }} />
        </div>
      </div>

      {step === 1 && (
        <Step1Registration
          formData={formData}
          setFormData={setFormData}
          handleNext={handleNext}
          handleCancel={handleCancel}
        />
      )}

      {step === 2 && (
        <Step2Declaration
          agreement={agreement}
          toggleAgreement={toggleAgreement}
          handleNext={handleNext}
          handlePrev={handlePrev}
          handleCancel={handleCancel}
        />
      )}

      {step === 3 && (
        <Step3Payment
          bankTarget={bankTarget}
          setBankTarget={setBankTarget}
          uniqueCode={uniqueCode}
          totalPayment={totalPayment}
          loading={loading}
          handlePrev={handlePrev}
          submitApplication={submitApplication}
        />
      )}
    </div>
  )
}
