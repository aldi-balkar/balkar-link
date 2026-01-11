export default function WorkflowPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold text-text-primary">Automate Workflow</h1>
        <span className="px-3 py-1 bg-orange-500 text-white text-sm font-bold rounded-full">Beta</span>
      </div>
      
      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 text-center mb-6">
        <div className="text-6xl mb-4">🔄</div>
        <h2 className="text-xl font-semibold text-white mb-2">Workflow Automation (Beta)</h2>
        <p className="text-slate-400 mb-6">
          Create automated workflows to save time and increase productivity.
        </p>
        <button className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors">
          Create Workflow
        </button>
      </div>

      <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-orange-500/30 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-2">🚀 Beta Feature</h3>
        <p className="text-slate-300">
          This feature is currently in beta testing. Some features may be limited or subject to change.
        </p>
      </div>
    </div>
  );
}
