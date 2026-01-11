export default function AffiliatesPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-text-primary mb-6">Affiliates</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Total Referrals</div>
          <div className="text-3xl font-bold text-white">0</div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Total Earnings</div>
          <div className="text-3xl font-bold text-white">$0.00</div>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h2 className="text-xl font-semibold text-white mb-4">Your Referral Link</h2>
        <div className="flex gap-3">
          <input
            type="text"
            value="https://lynk.com/ref/your-code"
            readOnly
            className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white"
          />
          <button className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors">
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
