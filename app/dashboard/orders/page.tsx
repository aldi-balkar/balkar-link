'use client';

export default function OrdersPage() {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Orders</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side - Product Orders */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm text-slate-600">My Lynkid:</span>
              <span className="text-sm font-medium text-slate-800">https://balkar.link/aldibalkar</span>
              <button className="flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
              <button className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm font-medium hover:from-blue-600 hover:to-blue-700">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Customize URL
              </button>
            </div>

            <h2 className="text-base font-semibold text-slate-800 mb-4">Product Orders</h2>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <input 
                  type="text" 
                  placeholder="Select Date"
                  className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
              </div>

              <select className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Transaction</option>
                <option>Success</option>
                <option>Pending</option>
                <option>Failed</option>
              </select>

              <div className="flex items-center gap-2">
                <select className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Product Title</option>
                  <option>Customer Name</option>
                  <option>Order ID</option>
                </select>
                <input 
                  type="text" 
                  placeholder="Select date range and keyword type for search."
                  className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
                  <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between py-3 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300" />
                  <span className="text-sm text-slate-600">(0) Selected</span>
                  <span className="text-sm text-red-500">Displaying : Lifetime Data</span>
                </div>
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50">
                  Actions
                </button>
              </div>
            </div>
          </div>

          {/* Order Item */}
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 mt-1" />
                <div>
                  <div className="text-sm text-slate-600 mb-1">15 May 2025 20:27</div>
                  <span className="inline-block px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded">SUCCESS</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3 ml-6">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-sm text-slate-600">Customer:</span>
              <span className="text-sm font-medium text-slate-800">sfabriany9@gmail.com</span>
            </div>

            <div className="flex items-start gap-3 ml-6">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                🎫
              </div>
              <div className="flex-1">
                <div className="flex items-start gap-2 mb-1">
                  <span className="px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded">content</span>
                  <h3 className="text-sm font-medium text-slate-800">Cara Dapetin Tiket Nonton Timnas Indonesia Langsung di GBK</h3>
                </div>
                <div className="text-sm text-slate-600 mt-2">
                  <span className="font-medium">Total Transaction</span>
                  <div className="text-lg font-semibold text-slate-800">Free</div>
                </div>
              </div>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm font-medium hover:from-blue-600 hover:to-blue-700">
                Detail
              </button>
            </div>
          </div>

          {/* Pagination */}
          <div className="p-4 flex items-center justify-center">
            <span className="text-sm text-slate-600">1</span>
          </div>
        </div>

        {/* Right Side - Order Details */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-base font-semibold text-slate-800 mb-6">Order Details</h2>
          
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-24 h-24 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-sm text-slate-600 text-center mb-2">Your transaction detail will appear here.</p>
            <p className="text-sm text-slate-500 text-center">Click <span className="font-medium">Detail</span> button on the left side.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
