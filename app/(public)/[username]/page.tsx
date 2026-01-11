import { notFound } from 'next/navigation';
import Button from '@/components/ui/Button';

// Mock data - in a real app, this would come from the API
const mockUserData = {
  johnsmith: {
    name: 'John Smith',
    bio: 'Creator, developer, and accessibility advocate. Building inclusive web experiences.',
    avatar: 'https://via.placeholder.com/150',
    links: [
      { id: '1', title: 'My Website', url: 'https://johnsmith.com', active: true },
      { id: '2', title: 'Twitter', url: 'https://twitter.com/johnsmith', active: true },
      { id: '3', title: 'GitHub', url: 'https://github.com/johnsmith', active: true },
      { id: '4', title: 'LinkedIn', url: 'https://linkedin.com/in/johnsmith', active: true },
      { id: '5', title: 'Blog', url: 'https://blog.johnsmith.com', active: true },
    ],
  },
};

async function getUserProfile(username: string) {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockUserData[username as keyof typeof mockUserData] || null;
}

export default async function PublicProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const user = await getUserProfile(params.username);

  if (!user) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
      
      <main className="max-w-2xl mx-auto relative z-10">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8 sm:mb-12 text-center">
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-primary to-emerald-400 rounded-full flex items-center justify-center text-white text-3xl sm:text-4xl font-bold mb-4 shadow-lg shadow-primary/30 pulse-glow">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={`${user.name}'s avatar`}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              user.name.charAt(0).toUpperCase()
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">{user.name}</h1>
          <p className="text-base sm:text-lg text-text-secondary max-w-md leading-relaxed">{user.bio}</p>
        </div>

        {/* Links */}
        <nav aria-label="Social and external links">
          <ul className="space-y-3 sm:space-y-4">
            {user.links
              .filter(link => link.active)
              .map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-surface hover:bg-primary/10 hover:border-primary/50 border-2 border-surface-light rounded-xl p-5 sm:p-6 text-center transition-all duration-300 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
                  >
                    <span className="text-base sm:text-lg font-semibold text-text-primary">
                      {link.title}
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        {/* Footer */}
        <footer className="mt-12 sm:mt-16 text-center">
          <p className="text-text-secondary text-sm sm:text-base mb-4">
            ✨ Create your own link-in-bio page
          </p>
          <a
            href="/"
            className="inline-block bg-gradient-to-r from-primary to-emerald-400 hover:from-primary-hover hover:to-emerald-500 text-white font-medium px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background shine-effect shadow-lg shadow-primary/30 hover:scale-105 text-sm sm:text-base"
          >
            🚀 Get Started with Balkar Link
          </a>
        </footer>
      </main>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: { username: string };
}) {
  const user = await getUserProfile(params.username);

  if (!user) {
    return {
      title: 'User Not Found',
    };
  }

  return {
    title: `${user.name} | Balkar Link`,
    description: user.bio,
  };
}
