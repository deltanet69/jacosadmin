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
  handleCancel: () => void
}

export default function Step3Payment({
  bankTarget,
  setBankTarget,
  uniqueCode,
  totalPayment,
  loading,
  handlePrev,
  submitApplication,
  handleCancel
}: Step3Props) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-sm border border-gray-100">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Payment Information</h2>
          <p className="text-sm text-gray-500">Please choose a bank and transfer the exact amount.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bank Selection */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wider mb-4">Select Target Bank</h3>

            <div
              onClick={() => setBankTarget('BNI')}
              className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center shadow-sm ${bankTarget === 'BNI' ? 'border-[#0c1839] bg-blue-50/50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
            >
              <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${bankTarget === 'BNI' ? 'border-[#0c1839]' : 'border-gray-300'}`}>
                {bankTarget === 'BNI' && <div className="w-3 h-3 bg-[#0c1839] rounded-full" />}
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900 text-lg uppercase">BNI</p>
                <p className="text-xl font-bold text-[#0c1839] font-mono tracking-wider mt-0.5">2028 500 224</p>
                <p className="text-[11px] text-gray-500 font-medium uppercase mt-1 leading-tight">Yayasan Cahaya Pembangunan Global Indonesia</p>
              </div>
              <Building2 className={`w-7 h-7 ${bankTarget === 'BNI' ? 'text-[#0c1839]' : 'text-gray-300'}`} />
            </div>

            <div
              onClick={() => setBankTarget('BCA')}
              className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center shadow-sm ${bankTarget === 'BCA' ? 'border-[#0c1839] bg-blue-50/50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
            >
              <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${bankTarget === 'BCA' ? 'border-[#0c1839]' : 'border-gray-300'}`}>
                {bankTarget === 'BCA' && <div className="w-3 h-3 bg-[#0c1839] rounded-full" />}
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900 text-lg uppercase">BCA</p>
                <p className="text-xl font-bold text-[#0c1839] font-mono tracking-wider mt-0.5">555 555 5188</p>
                <p className="text-[11px] text-gray-500 font-medium uppercase mt-1 leading-tight">Yayasan Cahaya Pembangunan Global Indonesia</p>
              </div>
              <Building2 className={`w-7 h-7 ${bankTarget === 'BCA' ? 'text-[#0c1839]' : 'text-gray-300'}`} />
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-gray-50/50 rounded-2xl p-8 border border-gray-100 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wider mb-6">Payment Summary</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 font-medium">Registration Fee</p>
                  <p className="font-bold text-gray-900">Rp 1.000.000</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 font-medium flex items-center">
                    Unique Code 
                    <span className="text-[9px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold ml-2 uppercase">Random</span>
                  </p>
                  <p className="font-bold text-[#0c1839]">Rp {uniqueCode}</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200 mt-8 md:mt-0">
              <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest mb-1">Total Amount Due</p>
              <p className="font-black text-4xl text-gray-900">Rp {totalPayment.toLocaleString('id-ID')}</p>
              <div className="flex items-start gap-3 text-xs text-amber-700 mt-6 bg-amber-50/50 p-4 rounded-xl border border-amber-100/50 leading-relaxed font-medium transition-all hover:bg-amber-50">
                <div className="flex-shrink-0 mt-0.5">ℹ️</div>
                <p>Please transfer the exact amount including the unique code for faster automatic verification.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 pb-10">
        <button 
          onClick={handleCancel} 
          className="text-gray-400 font-bold hover:text-red-500 transition-colors text-sm px-4 py-2 disabled:opacity-50"
          disabled={loading}
        >
          Cancel Registration
        </button>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button disabled={loading} onClick={handlePrev} className="px-8 py-4 rounded-full font-bold text-gray-500 bg-gray-100 hover:bg-gray-200 transition-colors text-sm w-full sm:w-auto sm:order-1 disabled:opacity-50">
            Back
          </button>
          <button
            onClick={submitApplication}
            disabled={loading}
            className="bg-[#0c1839] text-white w-full sm:w-auto px-12 py-4 rounded-full font-bold hover:bg-blue-900 transition-all shadow-lg hover:shadow-blue-900/20 disabled:opacity-50 text-sm flex items-center justify-center transform hover:-translate-y-0.5 active:scale-[0.98]"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              <>
                Submit Application
                <ChevronRight className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
