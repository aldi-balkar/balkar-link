import { ReactNode } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';

export default function DashboardLayout({ children }: { readonly children: ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {/* Sidebar - Mobile overlay + Desktop fixed */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <Topbar />
        <main className="flex-1 overflow-y-auto flex flex-col">
          <div className="w-full flex-1 px-6 py-8 md:px-6">
            {children}
          </div>
          
          {/* Footer */}
          <footer className="bg-white border-t border-slate-200 mt-12">
            <div className="w-full px-6 py-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-slate-600">
                  © {new Date().getFullYear()} <span className="font-semibold text-slate-800">Balkar Link</span>. All rights reserved.
                </p>
                <div className="flex items-center gap-6 text-sm">
                  <button className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Terms & Conditions</button>
                  <span className="text-slate-300">•</span>
                  <button className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Privacy</button>
                  <span className="text-slate-300">•</span>
                  <button className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Contact Us</button>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
