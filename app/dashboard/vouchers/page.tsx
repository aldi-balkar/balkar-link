export default function VouchersPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-text-primary mb-6">Vouchers</h1>
      
      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 text-center mb-6">
        <div className="text-6xl mb-4">🎁</div>
        <h2 className="text-xl font-semibold text-white mb-2">Create & Manage Vouchers</h2>
        <p className="text-slate-400 mb-6">
          Create discount vouchers to share with your audience and boost sales.
        </p>
        <button className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors">
          Create Voucher
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Active Vouchers</div>
          <div className="text-3xl font-bold text-white">0</div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Redeemed</div>
          <div className="text-3xl font-bold text-white">0</div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Total Savings</div>
          <div className="text-3xl font-bold text-white">$0.00</div>
        </div>
      </div>
    </div>
  );
}
