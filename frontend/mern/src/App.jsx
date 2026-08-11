import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import { LayoutDashboard, CheckSquare, PlusSquare, User, LogOut } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 text-xl font-bold flex items-center gap-2 border-b border-slate-800">
            <CheckSquare className="text-blue-500" /> Task Manager
          </div>
          <nav className="mt-6 flex flex-col gap-1 px-4">
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition ${activeTab === 'dashboard' ? 'bg-blue-600 text-white font-medium' : 'text-gray-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <LayoutDashboard size={18} /> Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('tasks')} 
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition ${activeTab === 'tasks' ? 'bg-blue-600 text-white font-medium' : 'text-gray-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <CheckSquare size={18} /> Tasks
            </button>
            <button 
              onClick={() => setActiveTab('tasks')} 
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:bg-slate-800 hover:text-white text-left transition"
            >
              <PlusSquare size={18} /> Add Task
            </button>
            <button 
              onClick={() => setActiveTab('profile')} 
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition ${activeTab === 'profile' ? 'bg-blue-600 text-white font-medium' : 'text-gray-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <User size={18} /> Profile
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white shadow">R</div>
            <div>
              <p className="text-sm font-semibold text-white">Rituraj Roy</p>
              <p className="text-xs text-gray-400">riturajroy@example.com</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 w-full mt-2 transition">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
        {activeTab === 'tasks' && <TaskList />}
        {activeTab === 'profile' && (
          <div className="p-8 max-w-4xl">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile Information</h1>
            <p className="text-gray-500">Manage your account details and preferences.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;