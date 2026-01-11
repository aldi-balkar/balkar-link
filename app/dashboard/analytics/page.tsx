'use client';

export default function AnalyticsPage() {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Statistics</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Choose Date
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Total Views & Clicks Chart */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-base font-semibold text-slate-800 mb-6">Total Views & Clicks</h2>
          
          <div className="flex items-center gap-8 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <span className="text-sm text-slate-600">Views</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-sm text-slate-600">Clicks</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <div className="text-3xl font-bold text-slate-800 mb-1">3</div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-red-500">↓ 25.00%</span>
                <span className="text-slate-500">vs previous period</span>
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-800 mb-1">0</div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-500">----%</span>
                <span className="text-slate-500">vs previous period</span>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="relative h-64 border-b border-slate-200 pb-2">
            <div className="flex items-end justify-between h-full gap-4 px-4">
              <div className="flex flex-col items-center">
                <div className="flex items-end gap-1 h-full pb-6">
                  <div className="w-10 bg-yellow-400 rounded-t" style={{ height: '75%' }}></div>
                  <div className="w-10 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
                </div>
                <span className="text-xs text-slate-400 text-center">5<br />Jan</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-end gap-1 h-full pb-6">
                  <div className="w-10 bg-yellow-400/30 rounded-t" style={{ height: '15%' }}></div>
                  <div className="w-10 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
                </div>
                <span className="text-xs text-slate-400 text-center">7<br />Jan</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-end gap-1 h-full pb-6">
                  <div className="w-10 bg-yellow-400 rounded-t" style={{ height: '85%' }}></div>
                  <div className="w-10 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
                </div>
                <span className="text-xs text-slate-400 text-center">9<br />Jan</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-end gap-1 h-full pb-6">
                  <div className="w-10 bg-yellow-400 rounded-t" style={{ height: '90%' }}></div>
                  <div className="w-10 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
                </div>
                <span className="text-xs text-slate-400 text-center">11<br />Jan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Icons Clicks & Sales Distribution */}
        <div className="space-y-6">
          {/* Social Icons Clicks */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-800">Social Icons Clicks</h2>
              <button className="text-emerald-500 hover:text-emerald-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
              </svg>
              <div className="flex-1">
                <div className="font-medium text-slate-800">@aldibalkar</div>
                <div className="text-sm text-slate-500">Tiktok</div>
              </div>
              <div className="text-xl font-semibold text-slate-800">0</div>
            </div>
          </div>

          {/* Sales Distribution */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-6">Sales Distribution</h2>
            
            <div className="flex items-center justify-center h-32 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-800">0</div>
                <div className="text-sm text-slate-500">Total Sales</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="text-sm">
                  <div className="text-slate-500">Net Value (IDR)</div>
                  <div className="font-semibold text-slate-800">0</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <div className="text-sm">
                  <div className="text-slate-500">Affiliate IDR</div>
                  <div className="font-semibold text-slate-800">0</div>
                </div>
              </div>
            </div>
          </div>

          {/* Top 5 Sales by Product */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-slate-800">Top 5 Sales by Product</h2>
              <button className="text-emerald-500 hover:text-emerald-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
            <div className="flex items-center justify-center h-24">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-800">0</div>
                <div className="text-sm text-slate-500">Sales (IDR)</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Total Sales Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <h2 className="text-base font-semibold text-slate-800">Total Sales</h2>
          </div>
          
          <div className="mb-6">
            <div className="text-3xl font-bold text-slate-800 mb-1">0</div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-500">----%</span>
              <span className="text-slate-500">vs previous period</span>
            </div>
          </div>

          {/* Sales Amount Chart */}
          <div className="relative h-48 flex items-end justify-around gap-4 border-b border-slate-200 pb-2">
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-yellow-400/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">5<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-yellow-400/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">6<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-yellow-400/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">7<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-yellow-400/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">8<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-yellow-400/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">9<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-yellow-400/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">10<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-yellow-400/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">11<br />Jan</span>
            </div>
          </div>
        </div>

        {/* Sales Value Chart */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <h2 className="text-base font-semibold text-slate-800">Sales Value (IDR)</h2>
          </div>
          
          <div className="mb-6">
            <div className="text-3xl font-bold text-slate-800 mb-1">0</div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-500">----%</span>
              <span className="text-slate-500">vs previous period</span>
            </div>
          </div>

          {/* Sales Value Chart */}
          <div className="relative h-48 flex items-end justify-around gap-4 border-b border-slate-200 pb-2">
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">5<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">6<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">7<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">8<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">9<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">10<br />Jan</span>
            </div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-full h-full flex items-end justify-center">
                <div className="w-8 bg-emerald-500/30 rounded-t" style={{ height: '10%' }}></div>
              </div>
              <span className="text-xs text-slate-400 mt-2">11<br />Jan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Lifetime Sales Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm mt-6">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-800">Product Lifetime Sales</h2>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search..."
                className="pl-4 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <svg className="w-5 h-5 absolute right-3 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Product Title</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Views</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Sold</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Amount (IDR)</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Conversion</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                      📦
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">The Creator's Kit: Ongoing Photo Essentials</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-xs rounded">shop</span>
                        <span className="text-xs text-slate-500">🔥 (New Drops Regularly!)</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-800">2</td>
                <td className="px-6 py-4 text-sm text-slate-800">0</td>
                <td className="px-6 py-4 text-sm text-slate-800">0</td>
                <td className="px-6 py-4 text-sm text-slate-800">0.00%</td>
                <td className="px-6 py-4">
                  <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-lg">
                    View
                  </button>
                </td>
              </tr>
              <tr className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      🎫
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">Cara Dapetin Tiket Nonton Timnas Indonesia Langsung di GBK</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded">content</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-800">1</td>
                <td className="px-6 py-4 text-sm text-slate-800">0</td>
                <td className="px-6 py-4 text-sm text-slate-800">0</td>
                <td className="px-6 py-4 text-sm text-slate-800">0.00%</td>
                <td className="px-6 py-4">
                  <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-lg">
                    View
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <div className="text-sm text-slate-600">
            Showing 2 of 2 entries
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-400 cursor-not-allowed">
              «
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-400 cursor-not-allowed">
              ‹
            </button>
            <button className="px-3 py-1 bg-emerald-500 text-white rounded text-sm font-medium">
              1
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-400 cursor-not-allowed">
              ›
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-400 cursor-not-allowed">
              »
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
