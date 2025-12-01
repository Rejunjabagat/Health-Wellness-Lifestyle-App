import { useEffect, useState } from 'react';
import { healthTipsAPI, userAPI } from '../utils/api';
import { Lightbulb, Heart, Activity, Brain, Moon } from 'lucide-react';

export function HealthTips() {
  const [tips, setTips] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTips();
    loadProfile();
  }, []);

  const loadTips = async () => {
    try {
      const response = await healthTipsAPI.getAll();
      setTips(response.tips || []);
    } catch (error) {
      console.error('Failed to load health tips:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfile(response.profile || {});
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'nutrition':
        return <Heart className="w-6 h-6 text-red-500" />;
      case 'fitness':
        return <Activity className="w-6 h-6 text-blue-500" />;
      case 'mental':
        return <Brain className="w-6 h-6 text-purple-500" />;
      case 'sleep':
        return <Moon className="w-6 h-6 text-indigo-500" />;
      default:
        return <Lightbulb className="w-6 h-6 text-yellow-500" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'nutrition':
        return 'bg-red-100 text-red-800';
      case 'fitness':
        return 'bg-blue-100 text-blue-800';
      case 'mental':
        return 'bg-purple-100 text-purple-800';
      case 'sleep':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  // Personalized tips based on user data
  const personalizedTips = [
    {
      title: 'Stay Hydrated',
      content: 'Drink at least 8 glasses of water daily. Proper hydration improves energy, focus, and overall health.',
      category: 'general',
    },
    {
      title: 'Get Quality Sleep',
      content: 'Aim for 7-9 hours of sleep each night. Good sleep is essential for recovery, mood, and cognitive function.',
      category: 'sleep',
    },
    {
      title: 'Eat Balanced Meals',
      content: 'Include a mix of proteins, carbohydrates, and healthy fats in your diet. Balance is key to sustained energy.',
      category: 'nutrition',
    },
    {
      title: 'Regular Exercise',
      content: 'Aim for at least 150 minutes of moderate activity per week. Consistency is more important than intensity.',
      category: 'fitness',
    },
    {
      title: 'Practice Mindfulness',
      content: 'Take 10 minutes daily for meditation or deep breathing. Mental health is as important as physical health.',
      category: 'mental',
    },
  ];

  const allTips = [...personalizedTips, ...tips];

  if (loading) {
    return <div className="p-6">Loading health tips...</div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Health & Wellness Tips</h1>
        <p className="text-gray-600">Expert advice for a healthier lifestyle</p>
      </div>

      {/* Personalized Reminder */}
      {profile && (
        <div className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
          <h3 className="text-white mb-2">🎯 Personalized Reminder</h3>
          <p className="text-blue-100">
            {profile.goal 
              ? `Keep working towards your goal: ${profile.goal}. You're doing great!` 
              : 'Set your wellness goals in your profile to get personalized tips!'}
          </p>
        </div>
      )}

      {/* Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allTips.map((tip, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center flex-shrink-0">
                {getCategoryIcon(tip.category)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-gray-900">{tip.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs capitalize ${getCategoryColor(tip.category)}`}>
                    {tip.category}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{tip.content}</p>
                {tip.author && (
                  <p className="text-sm text-gray-500">By {tip.author}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {allTips.length === 0 && (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
          <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No health tips available yet.</p>
        </div>
      )}

      {/* Wellness Reminder Section */}
      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <h3 className="text-yellow-900 mb-3">💡 Daily Wellness Reminders</h3>
        <ul className="space-y-2 text-yellow-800">
          <li>• Take a 5-minute break every hour if you're sitting</li>
          <li>• Eat mindfully and avoid distractions during meals</li>
          <li>• Practice gratitude - write down 3 things you're grateful for</li>
          <li>• Get some sunlight exposure daily for vitamin D</li>
          <li>• Connect with friends or family regularly</li>
        </ul>
      </div>
    </div>
  );
}
