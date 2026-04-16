import React from "react"
import { CheckCircle2, ChevronRight, CreditCard, Building2 } from "lucide-react"

interface Step3Props {
  bankTarget: 'BNI' | 'BCA'
  setBankTarget: React.Dispatch<React.SetStateAction<'BNI' | 'BCA'>>
  uniqueCode: number
  totalPayment: number
  loading: boolean
  handlePrev: () => void
  submitApplication: () => void
}

export default function Step3Payment({
  bankTarget,
  setBankTarget,
  uniqueCode,
  totalPayment,
  loading,
  handlePrev,
  submitApplication
}: Step3Props) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h2 className="text-[19px] font-bold text-gray-900 mb-5">Payment Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Bank Selection */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700 text-sm mb-4">Select Target Bank</h3>

            <div
              onClick={() => setBankTarget('BNI')}
              className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center ${bankTarget === 'BNI' ? 'border-[#0c1839] bg-blue-50/50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
            >
              <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${bankTarget === 'BNI' ? 'border-[#0c1839]' : 'border-gray-300'}`}>
                {bankTarget === 'BNI' && <div className="w-3 h-3 bg-[#0c1839] rounded-full" />}
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900">BNI</p>
                <p className="text-xl font-bold text-gray-900 font-mono tracking-wider mt-1">2028 500 224</p>
                <p className="text-xs text-gray-600 mt-1 line-clamp-1">Yayasan Cahaya Pembangunan Global Indonesia</p>
              </div>
              <Building2 className={`w-6 h-6 ${bankTarget === 'BNI' ? 'text-[#0c1839]' : 'text-gray-400'}`} />
            </div>

            <div
              onClick={() => setBankTarget('BCA')}
              className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center ${bankTarget === 'BCA' ? 'border-[#0c1839] bg-blue-50/50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
            >
              <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${bankTarget === 'BCA' ? 'border-[#0c1839]' : 'border-gray-300'}`}>
                {bankTarget === 'BCA' && <div className="w-3 h-3 bg-[#0c1839] rounded-full" />}
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900">BCA</p>
                <p className="text-xl font-bold text-gray-900 font-mono tracking-wider mt-1">555 555 5188</p>
                <p className="text-xs text-gray-600 mt-1 line-clamp-1">Yayasan Cahaya Pembangunan Global Indonesia</p>
              </div>
              <Building2 className={`w-6 h-6 ${bankTarget === 'BCA' ? 'text-[#0c1839]' : 'text-gray-400'}`} />
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-gray-700 text-sm mb-4">Payment Summary</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <p className="text-gray-500">Registration Fee</p>
                  <p className="font-medium text-gray-900">Rp 1.000.000</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-500">Unique Code <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full ml-1">Random</span></p>
                  <p className="font-medium text-[#0c1839]">Rp {uniqueCode}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 mt-6 md:mt-0">
              <p className="text-gray-500 text-xs mb-1">Total Amount Due</p>
              <p className="font-bold text-3xl text-gray-900">Rp {totalPayment.toLocaleString('id-ID')}</p>
              <p className="text-xs text-amber-600 mt-3 font-medium bg-amber-50 p-2 rounded-lg border border-amber-100">
                Please transfer the exact amount including the unique code for faster  verification.
              </p>
            </div>
          </div>

        </div>
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-gray-100">
        <button disabled={loading} onClick={handlePrev} className="px-8 py-3 rounded-full font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors text-sm">
          Back
        </button>
        <button
          onClick={submitApplication}
          disabled={loading}
          className="bg-[#0c1839] text-white px-10 py-3 rounded-full font-bold hover:bg-blue-900 transition-colors disabled:opacity-50 text-sm overflow-hidden relative flex items-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {loading ? 'Processing...' : (
            <>
              Submit Application
              <ChevronRight className="w-4 h-4 ml-2" />
            </>
          )}
        </button>
      </div>
    </div>
  )
}
