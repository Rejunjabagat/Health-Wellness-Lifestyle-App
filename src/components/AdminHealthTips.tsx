import { useEffect, useState } from 'react';
import { healthTipsAPI } from '../utils/api';
import { Plus, Lightbulb } from 'lucide-react';

export function AdminHealthTips() {
  const [tips, setTips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'general',
  });

  useEffect(() => {
    loadTips();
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await healthTipsAPI.create(formData);
      resetForm();
      loadTips();
    } catch (error) {
      console.error('Failed to create health tip:', error);
      alert('Failed to create health tip. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      category: 'general',
    });
    setShowForm(false);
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

  if (loading) {
    return <div className="p-6">Loading health tips...</div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Manage Health Tips</h1>
          <p className="text-gray-600">Create and manage wellness tips for users</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create Tip
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Total Tips</p>
          <h3 className="text-gray-900">{tips.length}</h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Nutrition</p>
          <h3 className="text-red-600">
            {tips.filter(t => t.category === 'nutrition').length}
          </h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Fitness</p>
          <h3 className="text-blue-600">
            {tips.filter(t => t.category === 'fitness').length}
          </h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Mental</p>
          <h3 className="text-purple-600">
            {tips.filter(t => t.category === 'mental').length}
          </h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Sleep</p>
          <h3 className="text-indigo-600">
            {tips.filter(t => t.category === 'sleep').length}
          </h3>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Create New Health Tip</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="general">General</option>
                <option value="nutrition">Nutrition</option>
                <option value="fitness">Fitness</option>
                <option value="mental">Mental Health</option>
                <option value="sleep">Sleep</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="E.g., Benefits of Morning Exercise"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Content</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                rows={4}
                placeholder="Write your health tip here..."
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Publish Tip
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

      {/* Tips List */}
      <div className="space-y-4">
        {tips.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
            <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No health tips created yet. Create your first tip!</p>
          </div>
        ) : (
          tips.map((tip, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-gray-900">{tip.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs capitalize ${getCategoryColor(tip.category)}`}>
                      {tip.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{tip.content}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>By {tip.author}</span>
                    <span>•</span>
                    <span>{new Date(tip.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
