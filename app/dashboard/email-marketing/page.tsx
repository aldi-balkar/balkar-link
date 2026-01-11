export default function EmailMarketingPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-text-primary mb-6">E-Mail Marketing</h1>
      
      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 text-center mb-6">
        <div className="text-6xl mb-4">✉️</div>
        <h2 className="text-xl font-semibold text-white mb-2">Email Marketing Tools</h2>
        <p className="text-slate-400 mb-6">Create and manage email campaigns to reach your audience.</p>
        <button className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors">
          Create Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Subscribers</div>
          <div className="text-3xl font-bold text-white">0</div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Campaigns Sent</div>
          <div className="text-3xl font-bold text-white">0</div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-2">Open Rate</div>
          <div className="text-3xl font-bold text-white">0%</div>
        </div>
      </div>
    </div>
  );
}
