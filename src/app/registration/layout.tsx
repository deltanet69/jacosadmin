export default function AdmissionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col font-sans">
      <header className="max-w-7xl w-[95%] mx-auto mt-6 bg-[#0c1839] text-white rounded-[40px] px-8 py-3.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-4">
          <img src="/logo.png" alt="Logo" className="h-11 w-32 object-contain" />

        </div>
        <div className="flex items-center space-x-8 text-sm">
          <a href="https://jacos.id" className="hidden md:block font-normal hover:text-gray-300">Website Jacos.id</a>
          <a href="/jacos-login" className="bg-[#ffbb00] text-black px-8 py-2.5 rounded-full font-bold hover:bg-[#e5a800] transition-colors">Login</a>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl w-[95%] mx-auto pb-8 mt-4">
        {children}
      </main>
    </div>
  )
}
