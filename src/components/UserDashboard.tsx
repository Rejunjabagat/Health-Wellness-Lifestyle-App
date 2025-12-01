import { useEffect, useState } from 'react';
import { workoutAPI, mealAPI, moodAPI, bmiAPI } from '../utils/api';
import { Dumbbell, UtensilsCrossed, Smile, TrendingUp, Calendar } from 'lucide-react';

export function UserDashboard() {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalMeals: 0,
    totalCalories: 0,
    avgMood: 0,
    latestBMI: null as number | null,
  });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [workouts, meals, moods, bmiRecords] = await Promise.all([
        workoutAPI.getAll(),
        mealAPI.getAll(),
        moodAPI.getAll(),
        bmiAPI.getAll(),
      ]);

      // Calculate stats
      const totalCalories = meals.meals?.reduce((sum: number, m: any) => sum + (m.calories || 0), 0) || 0;
      const avgMood = moods.moods?.length > 0
        ? moods.moods.reduce((sum: number, m: any) => sum + (m.energy_level || 0), 0) / moods.moods.length
        : 0;
      
      const sortedBMI = bmiRecords.records?.sort((a: any, b: any) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );

      setStats({
        totalWorkouts: workouts.workouts?.length || 0,
        totalMeals: meals.meals?.length || 0,
        totalCalories,
        avgMood: Math.round(avgMood * 10) / 10,
        latestBMI: sortedBMI?.[0]?.bmi || null,
      });

      // Combine recent activities
      const activities: any[] = [];
      
      workouts.workouts?.slice(0, 3).forEach((w: any) => {
        activities.push({
          type: 'workout',
          date: w.date,
          description: `${w.exercise} - ${w.duration} min`,
          icon: Dumbbell,
          color: 'blue',
        });
      });

      meals.meals?.slice(0, 3).forEach((m: any) => {
        activities.push({
          type: 'meal',
          date: m.date,
          description: `${m.meal_type}: ${m.food} (${m.calories} cal)`,
          icon: UtensilsCrossed,
          color: 'green',
        });
      });

      // Sort by date
      activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setRecentActivity(activities.slice(0, 5));

    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Welcome to Your Dashboard</h1>
        <p className="text-gray-600">Track your wellness journey</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-gray-900">{stats.totalWorkouts}</h3>
          <p className="text-gray-600 text-sm">Total Workouts</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h3 className="text-gray-900">{stats.totalMeals}</h3>
          <p className="text-gray-600 text-sm">Meals Logged</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <h3 className="text-gray-900">{stats.totalCalories.toLocaleString()}</h3>
          <p className="text-gray-600 text-sm">Total Calories</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Smile className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h3 className="text-gray-900">
            {stats.latestBMI ? stats.latestBMI.toFixed(1) : 'N/A'}
          </h3>
          <p className="text-gray-600 text-sm">Latest BMI</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-6 h-6 text-gray-600" />
          <h2 className="text-gray-900">Recent Activity</h2>
        </div>

        {recentActivity.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No activity yet. Start tracking your wellness journey!
          </p>
        ) : (
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon;
              const bgColorClass = activity.color === 'blue' ? 'bg-blue-100' : 
                                   activity.color === 'green' ? 'bg-green-100' : 
                                   activity.color === 'purple' ? 'bg-purple-100' : 'bg-gray-100';
              const textColorClass = activity.color === 'blue' ? 'text-blue-600' : 
                                     activity.color === 'green' ? 'text-green-600' : 
                                     activity.color === 'purple' ? 'text-purple-600' : 'text-gray-600';
              
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className={`w-10 h-10 ${bgColorClass} rounded-full flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${textColorClass}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">{activity.description}</p>
                    <p className="text-gray-500 text-sm">{activity.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Tips */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
        <h3 className="text-blue-900 mb-3">💡 Daily Wellness Tip</h3>
        <p className="text-blue-800">
          Stay hydrated! Aim for 8 glasses of water per day to maintain optimal health and energy levels.
        </p>
      </div>
    </div>
  );
}