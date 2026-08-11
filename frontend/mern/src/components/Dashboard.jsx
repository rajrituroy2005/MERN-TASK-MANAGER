import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { ClipboardList, CheckCircle2, Clock, XCircle, Plus, ArrowRight } from 'lucide-react';

const Dashboard = ({ setActiveTab }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const { data } = await API.get('/tasks');
        setTasks(data.tasks || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard tasks:', error);
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed' || t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending' || t.status === 'todo').length;
  
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back, Rituraj! Here's what's happening with your tasks.</p>
        </div>
        <button 
          onClick={() => setActiveTab('tasks')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-sm transition"
        >
          <Plus size={18} /> Add New Task
        </button>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Tasks</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{totalTasks}</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><ClipboardList size={22} /></div>
          </div>
          <p className="text-xs text-gray-400 mt-4">All tasks created</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Completed</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{completedTasks}</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle2 size={22} /></div>
          </div>
          <p className="text-xs text-emerald-600 font-medium mt-4">{completionRate}% completed</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">In Progress</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{inProgressTasks}</h3>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Clock size={22} /></div>
          </div>
          <p className="text-xs text-gray-400 mt-4">Tasks in progress</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pending</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{pendingTasks}</h3>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-lg"><XCircle size={22} /></div>
          </div>
          <p className="text-xs text-rose-500 mt-4">Tasks pending</p>
        </div>
      </div>

      {/* Recent Tasks & Overview Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Tasks List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Recent Tasks</h2>
            <button onClick={() => setActiveTab('tasks')} className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {tasks.slice(0, 5).map((task) => (
              <div key={task._id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-sm text-gray-900">{task.title}</p>
                  <p className="text-xs text-gray-400">{task.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded ${
                    task.priority === 'high' ? 'bg-red-50 text-red-600' :
                    task.priority === 'medium' ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'
                  }`}>
                    {task.priority}
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded ${
                    task.status === 'completed' || task.status === 'done' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {task.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Overview Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Task Overview</h2>
            <div className="flex flex-col items-center justify-center py-6">
              <div className="w-36 h-36 rounded-full border-8 border-blue-500 border-t-emerald-500 border-r-rose-400 flex flex-col items-center justify-center shadow-inner">
                <span className="text-2xl font-bold text-gray-900">{totalTasks}</span>
                <span className="text-xs text-gray-400 uppercase">Total</span>
              </div>
            </div>
          </div>
          <div className="space-y-2 text-sm pt-4 border-t border-gray-100">
            <div className="flex justify-between"><span className="flex items-center gap-2 text-gray-600"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Completed</span><span className="font-semibold">{completedTasks}</span></div>
            <div className="flex justify-between"><span className="flex items-center gap-2 text-gray-600"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>In Progress</span><span className="font-semibold">{inProgressTasks}</span></div>
            <div className="flex justify-between"><span className="flex items-center gap-2 text-gray-600"><span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>Pending</span><span className="font-semibold">{pendingTasks}</span></div>
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-12 pt-4 border-t border-gray-200 flex justify-between text-xs text-gray-400">
        <p>2026 Task Manager. Built with MERN Stack.</p>
        <p>Version 1.0.0</p>
      </div>
    </div>
  );
};

export default Dashboard;