import { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';
import { Users, Activity, UtensilsCrossed, Smile, Lightbulb, TrendingUp } from 'lucide-react';

export function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await adminAPI.getStats();
      setStats(response.stats);
    } catch (error) {
      console.error('Failed to load admin stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading statistics...</div>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">System overview and statistics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-gray-900">{stats?.total_users || 0}</h2>
          <p className="text-gray-600">Total Users</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h2 className="text-gray-900">{stats?.total_workouts || 0}</h2>
          <p className="text-gray-600">Total Workouts</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h2 className="text-gray-900">{stats?.total_meals || 0}</h2>
          <p className="text-gray-600">Total Meals Logged</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <Smile className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <h2 className="text-gray-900">{stats?.total_mood_logs || 0}</h2>
          <p className="text-gray-600">Mood Logs</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <h2 className="text-gray-900">{stats?.total_bmi_records || 0}</h2>
          <p className="text-gray-600">BMI Records</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
          <h2 className="text-gray-900">{stats?.total_health_tips || 0}</h2>
          <p className="text-gray-600">Health Tips</p>
        </div>
      </div>

      {/* Activity Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <h3 className="text-gray-900 mb-4">System Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Average workouts per user</span>
              <span className="text-blue-600">
                {stats?.total_users > 0 
                  ? (stats.total_workouts / stats.total_users).toFixed(1)
                  : 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <span className="text-gray-700">Average meals per user</span>
              <span className="text-green-600">
                {stats?.total_users > 0 
                  ? (stats.total_meals / stats.total_users).toFixed(1)
                  : 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <span className="text-gray-700">User engagement rate</span>
              <span className="text-purple-600">
                {stats?.total_users > 0 
                  ? ((stats.total_workouts + stats.total_meals) / stats.total_users).toFixed(1)
                  : 0}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl shadow-md p-6">
          <h3 className="text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg transition-colors text-left">
              📊 View detailed reports
            </button>
            <button className="w-full bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg transition-colors text-left">
              👥 Manage user accounts
            </button>
            <button className="w-full bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg transition-colors text-left">
              💡 Post health tips
            </button>
            <button className="w-full bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg transition-colors text-left">
              ⚙️ System settings
            </button>
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="mt-6 bg-gray-50 rounded-xl p-6 border border-gray-200">
        <h3 className="text-gray-900 mb-4">System Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Platform</p>
            <p className="text-gray-900">Health & Wellness System</p>
          </div>
          <div>
            <p className="text-gray-600">Version</p>
            <p className="text-gray-900">1.0.0</p>
          </div>
          <div>
            <p className="text-gray-600">Last Updated</p>
            <p className="text-gray-900">{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
