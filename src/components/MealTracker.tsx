import { useEffect, useState } from 'react';
import { mealAPI } from '../utils/api';
import { Plus, Edit2, Trash2, UtensilsCrossed } from 'lucide-react';

export function MealTracker() {
  const [meals, setMeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    meal_type: 'breakfast',
    food: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  });

  useEffect(() => {
    loadMeals();
  }, []);

  const loadMeals = async () => {
    try {
      const response = await mealAPI.getAll();
      const sorted = (response.meals || []).sort(
        (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setMeals(sorted);
    } catch (error) {
      console.error('Failed to load meals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = {
        ...formData,
        calories: parseInt(formData.calories),
        protein: formData.protein ? parseInt(formData.protein) : 0,
        carbs: formData.carbs ? parseInt(formData.carbs) : 0,
        fat: formData.fat ? parseInt(formData.fat) : 0,
      };

      if (editingId) {
        await mealAPI.update(editingId, data);
      } else {
        await mealAPI.create(data);
      }

      resetForm();
      loadMeals();
    } catch (error) {
      console.error('Failed to save meal:', error);
      alert('Failed to save meal. Please try again.');
    }
  };

  const handleEdit = (meal: any) => {
    setFormData({
      date: meal.date,
      meal_type: meal.meal_type,
      food: meal.food,
      calories: meal.calories.toString(),
      protein: meal.protein?.toString() || '',
      carbs: meal.carbs?.toString() || '',
      fat: meal.fat?.toString() || '',
    });
    setEditingId(meal.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this meal?')) return;

    try {
      await mealAPI.delete(id);
      loadMeals();
    } catch (error) {
      console.error('Failed to delete meal:', error);
      alert('Failed to delete meal. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      meal_type: 'breakfast',
      food: '',
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const getTotalCalories = () => {
    return meals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
  };

  const getTodayCalories = () => {
    const today = new Date().toISOString().split('T')[0];
    return meals
      .filter(meal => meal.date === today)
      .reduce((sum, meal) => sum + (meal.calories || 0), 0);
  };

  if (loading) {
    return <div className="p-6">Loading meals...</div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Meal Tracker</h1>
          <p className="text-gray-600">Track your daily nutrition and calorie intake</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Meal
        </button>
      </div>

      {/* Calorie Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-green-100 mb-2">Today's Calories</p>
          <h2 className="text-white">{getTodayCalories().toLocaleString()} cal</h2>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-blue-100 mb-2">Total Calories (All Time)</p>
          <h2 className="text-white">{getTotalCalories().toLocaleString()} cal</h2>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6">
          <h3 className="text-gray-900 mb-4">
            {editingId ? 'Edit Meal' : 'New Meal'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Meal Type</label>
                <select
                  value={formData.meal_type}
                  onChange={(e) => setFormData({ ...formData, meal_type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                  <option value="snack">Snack</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Food/Description</label>
                <input
                  type="text"
                  value={formData.food}
                  onChange={(e) => setFormData({ ...formData, food: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="e.g., Grilled chicken salad"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Calories *</label>
                <input
                  type="number"
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="350"
                  required
                  min="0"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Protein (g)</label>
                <input
                  type="number"
                  value={formData.protein}
                  onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="25"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Carbs (g)</label>
                <input
                  type="number"
                  value={formData.carbs}
                  onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="30"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Fat (g)</label>
                <input
                  type="number"
                  value={formData.fat}
                  onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="15"
                  min="0"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                {editingId ? 'Update' : 'Save'}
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

      {/* Meal List */}
      <div className="space-y-4">
        {meals.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
            <UtensilsCrossed className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No meals recorded yet. Start tracking!</p>
          </div>
        ) : (
          meals.map((meal) => (
            <div
              key={meal.id}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <UtensilsCrossed className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900">{meal.food}</h3>
                      <p className="text-gray-500 text-sm capitalize">{meal.meal_type} • {meal.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full">
                      {meal.calories} cal
                    </div>
                    {meal.protein > 0 && (
                      <span className="text-gray-600">Protein: {meal.protein}g</span>
                    )}
                    {meal.carbs > 0 && (
                      <span className="text-gray-600">Carbs: {meal.carbs}g</span>
                    )}
                    {meal.fat > 0 && (
                      <span className="text-gray-600">Fat: {meal.fat}g</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(meal)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(meal.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
