export default function TutorialsPage() {
  const tutorials = [
    { id: 1, title: 'Getting Started with LYNK', duration: '5 min', thumbnail: '🎬' },
    { id: 2, title: 'How to Add Links', duration: '3 min', thumbnail: '🔗' },
    { id: 3, title: 'Customizing Your Profile', duration: '7 min', thumbnail: '🎨' },
    { id: 4, title: 'Understanding Analytics', duration: '6 min', thumbnail: '📊' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-text-primary mb-6">Tutorials</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tutorials.map((tutorial) => (
          <div
            key={tutorial.id}
            className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-primary transition-colors cursor-pointer"
          >
            <div className="text-6xl mb-4 text-center">{tutorial.thumbnail}</div>
            <h3 className="text-lg font-semibold text-white mb-2">{tutorial.title}</h3>
            <p className="text-slate-400 text-sm">{tutorial.duration}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
