'use client';

import { useState } from 'react';

interface LinkBlock {
  id: string;
  type: 'link' | 'header' | 'product';
  title: string;
  url?: string;
  emoji?: string;
  active: boolean;
  badge?: string;
}

export default function LinksPage() {
  const [selectedPage, setSelectedPage] = useState('home');
  const [links, setLinks] = useState<LinkBlock[]>([
    { 
      id: '1', 
      type: 'link',
      emoji: '🎫',
      title: 'Cara Dapetin Tiket Nonton Timnas Indonesia Langsung di GBK', 
      url: 'https://balkar.link/tiket-timnas',
      active: true,
      badge: 'NEW'
    },
    { 
      id: '2', 
      type: 'link',
      emoji: '📸',
      title: "The Creator's Kit: Ongoing Photo Essentials 🔥📸 (New Drops Regularly!)", 
      url: 'https://balkar.link/photo-kit',
      active: true
    },
  ]);

  const handleDelete = (id: string) => {
    setLinks(links.filter(link => link.id !== id));
  };

  const moveUp = (index: number) => {
    if (index > 0) {
      const newLinks = [...links];
      [newLinks[index], newLinks[index - 1]] = [newLinks[index - 1], newLinks[index]];
      setLinks(newLinks);
    }
  };

  const moveDown = (index: number) => {
    if (index < links.length - 1) {
      const newLinks = [...links];
      [newLinks[index], newLinks[index + 1]] = [newLinks[index + 1], newLinks[index]];
      setLinks(newLinks);
    }
  };

  return (
    <div className="w-full flex gap-6">
      {/* Left Content - 60% */}
      <div className="flex-1" style={{ maxWidth: '60%' }}>
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-800 mb-2">My Lynk</h1>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-medium text-slate-600">My LynkId:</span>
          <a href="https://balkar.link/aldibalkar" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            https://balkar.link/aldibalkar
          </a>
          <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share
          </button>
          <button className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Customize URL
          </button>
        </div>
      </div>

      {/* Pages and Add Block Button */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setSelectedPage('home')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              selectedPage === 'home' 
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' 
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Home
          </button>
          <button className="p-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </button>
          <button className="px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            + Page
          </button>
        </div>

        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add new block
        </button>
      </div>

      {/* Block List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="p-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-800">Block List</h3>
        </div>
        
        <div className="divide-y divide-slate-200">
          {links.map((link, index) => (
            <div key={link.id} className="p-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                {/* Drag Handle */}
                <button className="text-slate-400 hover:text-slate-600 cursor-move">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                  </svg>
                </button>

                {/* Icon/Emoji */}
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  {link.emoji ? (
                    <span className="text-xl">{link.emoji}</span>
                  ) : (
                    <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-slate-800 truncate">{link.title}</h4>
                    {link.badge && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-semibold rounded">
                        {link.badge}
                      </span>
                    )}
                  </div>
                  {link.url && (
                    <p className="text-xs text-slate-500 truncate">{link.url}</p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => moveDown(index)}
                    disabled={index === links.length - 1}
                    className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button 
                    onClick={() => handleDelete(link.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* Right Preview - 40% */}
      <div className="flex-1" style={{ maxWidth: '40%' }}>
      <div className="sticky top-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-base font-semibold text-slate-800 mb-4">Page Preview</h3>
        <div className="bg-slate-50 rounded-lg p-8 flex justify-center">
          {/* iPhone Frame */}
          <div className="relative w-[280px]">
            {/* Phone Body */}
            <div className="bg-slate-900 rounded-[3rem] p-2 shadow-2xl">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-3xl z-10"></div>
              
              {/* Screen */}
              <div className="bg-white rounded-[2.5rem] h-[580px] overflow-hidden relative">
                {/* Status Bar */}
                <div className="absolute top-0 left-0 right-0 h-10 flex items-center justify-between px-6 pt-2 text-[10px] font-semibold text-slate-800 z-10">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
                    </svg>
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16.67 4H15V2h-2v2H11V2H9v2H7.33C6.6 4 6 4.6 6 5.33v16.34C6 22.4 6.6 23 7.33 23h9.34c.73 0 1.33-.6 1.33-1.33V5.33C18 4.6 17.4 4 16.67 4zM16 18H8v-1h8v1zm0-3H8v-1h8v1zm0-3H8v-1h8v1z"/>
                    </svg>
                  </div>
                </div>

                {/* Content */}
                <div className="h-full overflow-y-auto pt-8 pb-6 px-5">
                  <div className="text-center mb-5">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white font-bold text-xl">A</span>
                    </div>
                    <h3 className="font-semibold text-slate-800 text-sm mb-1">@aldibalkar</h3>
                    <p className="text-[10px] text-slate-600 px-2 leading-tight">
                      Hey! I talk life with creativity and digital products I made. Let's collab remotely if you're down!
                    </p>
                    <div className="flex justify-center gap-2 mt-2">
                      <svg className="w-4 h-4 text-slate-600" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.4 0 0 5.4 0 12c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6C20.6 21.8 24 17.3 24 12c0-6.6-5.4-12-12-12z"/>
                      </svg>
                    </div>
                  </div>
                  
                  <div className="space-y-2.5">
                    {links.filter(l => l.active).map(link => (
                      <div key={link.id} className="bg-slate-100 rounded-xl p-2.5 flex items-center gap-2.5 hover:bg-slate-200 transition-colors">
                        <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                          <span className="text-xs">{link.emoji}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-medium text-slate-800 line-clamp-2 leading-tight">{link.title}</p>
                        </div>
                        {link.badge && (
                          <span className="px-1.5 py-0.5 bg-red-500 text-white text-[8px] font-bold rounded flex-shrink-0">
                            {link.badge}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-900 rounded-full"></div>
              </div>
            </div>
            
            {/* Side Buttons */}
            <div className="absolute left-0 top-20 w-1 h-8 bg-slate-800 rounded-r"></div>
            <div className="absolute left-0 top-32 w-1 h-12 bg-slate-800 rounded-r"></div>
            <div className="absolute left-0 top-48 w-1 h-12 bg-slate-800 rounded-r"></div>
            <div className="absolute right-0 top-28 w-1 h-16 bg-slate-800 rounded-l"></div>
          </div>
        </div>
      </div>
      </div>
      </div>
    </div>
  );
}
