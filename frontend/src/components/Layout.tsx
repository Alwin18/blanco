import { Layers, Search, Bell, User, LogOut, ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  projectName?: string;
  projectKey?: string;
  onLogout?: () => void;
  onBackToProjects?: () => void;
}

export function Layout({ children, projectName, projectKey, onLogout, onBackToProjects }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Layers className="w-6 h-6 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">TaskFlow</span>
              </div>

              {projectName && onBackToProjects && (
                <button
                  onClick={onBackToProjects}
                  className="flex items-center space-x-1 px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Projects</span>
                </button>
              )}

              {projectName && (
                <div className="flex items-center space-x-2 pl-6 border-l border-gray-200">
                  <span className="text-sm font-medium text-gray-500">{projectKey}</span>
                  <span className="text-sm font-semibold text-gray-900">{projectName}</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  className="pl-10 pr-4 py-2 w-64 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>

              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <User className="w-5 h-5 text-gray-600" />
              </button>

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="pt-[73px]">
        {children}
      </main>
    </div>
  );
}


