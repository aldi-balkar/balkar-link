'use client';

import { useState } from 'react';

const layoutStyles = [
  { id: 'classic', name: 'Classic', preview: '/images/layout-classic.jpg' },
  { id: 'modern', name: 'Modern (without bar)', badge: 'PRO', preview: '/images/layout-modern.jpg' },
  { id: 'clean', name: 'Clean (no profile picture)', preview: '/images/layout-clean.jpg' },
];

const templates = [
  { id: 'classic', name: 'Classic', color: 'from-pink-400 to-purple-500' },
  { id: 'city', name: 'City Vibes', color: 'from-slate-700 to-slate-900', image: 'city' },
  { id: 'splash', name: 'Splash Wave', color: 'from-orange-300 to-pink-300' },
  { id: 'purple', name: 'Purple Doodle', color: 'from-purple-600 to-fuchsia-600' },
  { id: 'orange', name: 'Orange Doodle', color: 'from-orange-500 to-red-500' },
  { id: 'sunset', name: 'Sunset Mountain', color: 'from-yellow-400 to-orange-500', image: 'sunset' },
  { id: 'pink', name: 'Pink Sea', color: 'from-pink-300 to-rose-300' },
];

const backgrounds = [
  { id: 'flat', name: 'Flat Color', type: 'color' },
  { id: 'gradient-up', name: 'Gradient Up', type: 'gradient' },
  { id: 'gradient-down', name: 'Gradient Down', type: 'gradient' },
  { id: 'upload', name: 'Upload Image', type: 'upload' },
];

const buttonShapes = [
  { id: 'rectangle', name: 'Rectangle' },
  { id: 'rounded', name: 'Rounded' },
  { id: 'pill', name: 'Pill' },
];

const fonts = [
  { id: 'helvetica', name: 'Helvetica' },
  { id: 'lato', name: 'Lato' },
  { id: 'letter-gothic', name: 'Letter Gothic STD' },
  { id: 'montserrat', name: 'Montserrat' },
  { id: 'rubik', name: 'Rubik' },
  { id: 'poppins', name: 'Poppins' },
  { id: 'playfair', name: 'Playfair' },
  { id: 'rubik-wet', name: 'Rubik Wet Paint' },
  { id: 'cookie', name: 'Cookie' },
  { id: 'sail', name: 'Sail' },
  { id: 'pacifico', name: 'Pacifico' },
  { id: 'aesthetic', name: 'Aesthetic' },
  { id: 'jost', name: 'Jost' },
  { id: 'satisfy', name: 'Satisfy' },
];

export default function AppearancePage() {
  const [selectedLayout, setSelectedLayout] = useState('classic');
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [selectedBackground, setSelectedBackground] = useState('flat');
  const [backgroundColor, setBackgroundColor] = useState('#3b82f6');
  const [selectedFont, setSelectedFont] = useState('helvetica');
  const [aboutText, setAboutText] = useState("Hey! I talk life with disability, creativity, and digital products I made. Let's collab remotely if you're down!");

  return (
    <div className="w-full flex gap-6">
      {/* Left Content - 60% */}
      <div className="flex-1" style={{ maxWidth: '60%' }}>
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-800 mb-2">Appearance</h1>
          <div className="flex items-center gap-3">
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

        {/* Page Style */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-800">Page Style</h2>
          </div>
          
          {/* Member Area Toggle */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-700">Enable Member Area Menu for Members</span>
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <label className="relative inline-flex items-center cursor-pointer" aria-label="Toggle member area menu">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Layout Options */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium text-slate-700">Layout</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-xs font-semibold rounded">PRO</span>
            </div>
            <p className="text-xs text-slate-500 mb-4">This change will affect your product detail page as well</p>
            
            <div className="grid grid-cols-3 gap-4">
              {layoutStyles.map((layout) => (
                <button
                  key={layout.id}
                  onClick={() => setSelectedLayout(layout.id)}
                  className={`relative p-3 rounded-lg border-2 transition-all ${
                    selectedLayout === layout.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {layout.badge && (
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-blue-500 text-white text-xs font-semibold rounded-full">
                      {layout.badge}
                    </span>
                  )}
                  <div className="aspect-[3/4] bg-slate-100 rounded-lg mb-2 flex items-center justify-center">
                    <div className="w-8 h-8 bg-slate-300 rounded-full"></div>
                  </div>
                  <p className="text-xs font-medium text-slate-700 text-center">{layout.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Banner */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Banner</h3>
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
            <svg className="w-12 h-12 text-slate-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm text-slate-600">Optimize banner size 1200 x 628 px</p>
          </div>
        </div>

        {/* Profile Image */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-800">Profile Image</h3>
            <button className="text-red-500 hover:text-red-600">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">A</span>
            </div>
            <button className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">About</h3>
          <div className="relative">
            <textarea
              value={aboutText}
              onChange={(e) => setAboutText(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={3}
            />
            <button className="absolute bottom-3 right-3 text-slate-400 hover:text-slate-600">
              😊
            </button>
          </div>
        </div>

        {/* Color */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Color</h3>
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-lg border-2 border-slate-200 cursor-pointer"
              style={{ backgroundColor: backgroundColor }}
            ></div>
            <input
              type="text"
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Social Links</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg">
              <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
              </svg>
              <span className="flex-1 text-sm font-medium text-slate-700">TikTok</span>
              <span className="text-xs text-emerald-600 font-medium">true</span>
              <button className="text-slate-400 hover:text-slate-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {['Telegram', 'Website', 'Email', 'Discord', 'TikTok', 'Instagram', 'Youtube', 'Twitch', 'LinkedIn', 'Twitter', 'Facebook', 'Behance', 'Dribbble', 'Whatsapp', 'Spotify'].map((social) => (
                <button
                  key={social}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Template */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Template</h3>
          <div className="grid grid-cols-4 gap-4">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`group relative rounded-xl overflow-hidden aspect-[3/4] ${
                  selectedTemplate === template.id ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <div className={`w-full h-full bg-gradient-to-br ${template.color}`}></div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <p className="absolute bottom-2 left-2 text-xs font-medium text-white drop-shadow">{template.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Background */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Background</h3>
          <div className="grid grid-cols-4 gap-4 mb-4">
            {backgrounds.map((bg) => (
              <button
                key={bg.id}
                onClick={() => setSelectedBackground(bg.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedBackground === bg.id ? 'border-blue-500 bg-blue-50' : 'border-slate-200'
                }`}
              >
                <div className="aspect-square bg-blue-500 rounded-lg mb-2"></div>
                <p className="text-xs font-medium text-slate-700 text-center">{bg.name}</p>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">Background Color</span>
            <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
            <input
              type="text"
              value={backgroundColor}
              className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="mt-3 flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Upload image
          </button>
        </div>

        {/* Buttons */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Buttons</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-slate-700 mb-3">Fill</p>
              <div className="space-y-2">
                <div className="border-2 border-dashed border-slate-300 rounded p-3"></div>
                <div className="bg-blue-600 rounded p-3"></div>
                <div className="bg-blue-600 rounded-full p-3"></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700 mb-3">Outline</p>
              <div className="space-y-2">
                <div className="border-2 border-blue-600 rounded p-3"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Fonts */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-4">Fonts</h3>
          <div className="grid grid-cols-4 gap-4">
            {fonts.map((font) => (
              <button
                key={font.id}
                onClick={() => setSelectedFont(font.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedFont === font.id ? 'border-blue-500 bg-blue-50' : 'border-slate-200'
                }`}
              >
                <div className="text-2xl font-bold mb-1">Aa</div>
                <p className="text-xs text-slate-600">{font.name}</p>
              </button>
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
                  <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-[2.5rem] h-[580px] overflow-hidden relative">
                    {/* Status Bar */}
                    <div className="absolute top-0 left-0 right-0 h-10 flex items-center justify-between px-6 pt-2 text-[10px] font-semibold text-white z-10">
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

                    {/* Top Bar */}
                    <div className="absolute top-8 left-0 right-0 px-5 py-2 flex items-center justify-between z-10">
                      <span className="text-xs font-semibold text-white">Home</span>
                      <div className="flex items-center gap-2">
                        <button className="text-white">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </button>
                        <button className="text-white">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="h-full overflow-y-auto pt-20 pb-6 px-5">
                      <div className="text-center mb-5">
                        <div className="w-16 h-16 bg-white rounded-full mx-auto mb-2 flex items-center justify-center shadow-lg">
                          <span className="text-blue-600 font-bold text-xl">👤</span>
                        </div>
                        <h3 className="font-semibold text-white text-sm mb-1">aldibalkar</h3>
                        <p className="text-[10px] text-white/90 px-2 leading-tight">
                          {aboutText}
                        </p>
                        <div className="flex justify-center gap-2 mt-2">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                          </svg>
                        </div>
                      </div>
                      
                      <div className="space-y-2.5">
                        <div className="bg-white/95 backdrop-blur-sm rounded-full p-3 text-center hover:bg-white transition-colors shadow">
                          <p className="text-[10px] font-medium text-slate-800">🎫 Cara Dapetin Tiket Nonton Timnas Indonesia</p>
                        </div>
                        <div className="bg-white/95 backdrop-blur-sm rounded-full p-3 text-center hover:bg-white transition-colors shadow">
                          <p className="text-[10px] font-medium text-slate-800">📸 The Creator's Kit: Ongoing Photo Essentials</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Home Indicator */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/50 rounded-full"></div>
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
