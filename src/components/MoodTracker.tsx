import { useEffect, useState } from 'react';
import { moodAPI } from '../utils/api';
import { Plus, Smile, Meh, Frown, Battery, BatteryMedium, BatteryLow } from 'lucide-react';

export function MoodTracker() {
  const [moods, setMoods] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    mood: 'good',
    energy_level: 5,
    notes: '',
  });

  useEffect(() => {
    loadMoods();
  }, []);

  const loadMoods = async () => {
    try {
      const response = await moodAPI.getAll();
      const sorted = (response.moods || []).sort(
        (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setMoods(sorted);
    } catch (error) {
      console.error('Failed to load moods:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = {
        ...formData,
        energy_level: parseInt(formData.energy_level.toString()),
      };

      await moodAPI.create(data);
      resetForm();
      loadMoods();
    } catch (error) {
      console.error('Failed to save mood:', error);
      alert('Failed to save mood. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      mood: 'good',
      energy_level: 5,
      notes: '',
    });
    setShowForm(false);
  };

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'great':
      case 'good':
        return <Smile className="w-6 h-6 text-green-600" />;
      case 'okay':
        return <Meh className="w-6 h-6 text-yellow-600" />;
      case 'bad':
      case 'terrible':
        return <Frown className="w-6 h-6 text-red-600" />;
      default:
        return <Meh className="w-6 h-6 text-gray-600" />;
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'great':
      case 'good':
        return 'bg-green-100 text-green-800';
      case 'okay':
        return 'bg-yellow-100 text-yellow-800';
      case 'bad':
      case 'terrible':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getEnergyIcon = (level: number) => {
    if (level >= 7) return <Battery className="w-5 h-5 text-green-600" />;
    if (level >= 4) return <BatteryMedium className="w-5 h-5 text-yellow-600" />;
    return <BatteryLow className="w-5 h-5 text-red-600" />;
  };

  if (loading) {
    return <div className="p-6">Loading mood logs...</div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Mood & Energy Tracker</h1>
          <p className="text-gray-600">Track your daily mood and energy levels</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Log Mood
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6">
          <h3 className="text-gray-900 mb-4">New Mood Log</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Mood</label>
                <select
                  value={formData.mood}
                  onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                >
                  <option value="great">😊 Great</option>
                  <option value="good">🙂 Good</option>
                  <option value="okay">😐 Okay</option>
                  <option value="bad">😔 Bad</option>
                  <option value="terrible">😢 Terrible</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">
                Energy Level: {formData.energy_level}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.energy_level}
                onChange={(e) => setFormData({ ...formData, energy_level: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>Low Energy</span>
                <span>High Energy</span>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Notes (optional)</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                rows={3}
                placeholder="How are you feeling today?"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Save
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mood List */}
      <div className="space-y-4">
        {moods.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
            <Smile className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No mood logs yet. Start tracking how you feel!</p>
          </div>
        ) : (
          moods.map((mood) => (
            <div
              key={mood.id}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  {getMoodIcon(mood.mood)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm capitalize ${getMoodColor(mood.mood)}`}>
                      {mood.mood}
                    </span>
                    <p className="text-gray-500 text-sm">{mood.date}</p>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    {getEnergyIcon(mood.energy_level)}
                    <span className="text-sm text-gray-600">
                      Energy Level: {mood.energy_level}/10
                    </span>
                  </div>
                  {mood.notes && (
                    <p className="text-gray-700 mt-3">{mood.notes}</p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
