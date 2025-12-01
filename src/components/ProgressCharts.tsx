import { useEffect, useState, useRef } from 'react';
import { workoutAPI, mealAPI, moodAPI, bmiAPI } from '../utils/api';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export function ProgressCharts() {
  const [loading, setLoading] = useState(true);
  const workoutChartRef = useRef<HTMLCanvasElement>(null);
  const calorieChartRef = useRef<HTMLCanvasElement>(null);
  const moodChartRef = useRef<HTMLCanvasElement>(null);
  const bmiChartRef = useRef<HTMLCanvasElement>(null);
  const chartInstances = useRef<Chart[]>([]);

  useEffect(() => {
    loadChartData();
    return () => {
      // Cleanup charts on unmount
      chartInstances.current.forEach(chart => chart.destroy());
    };
  }, []);

  const loadChartData = async () => {
    try {
      const [workouts, meals, moods, bmiRecords] = await Promise.all([
        workoutAPI.getAll(),
        mealAPI.getAll(),
        moodAPI.getAll(),
        bmiAPI.getAll(),
      ]);

      createWorkoutChart(workouts.workouts || []);
      createCalorieChart(meals.meals || []);
      createMoodChart(moods.moods || []);
      createBMIChart(bmiRecords.records || []);
    } catch (error) {
      console.error('Failed to load chart data:', error);
    } finally {
      setLoading(false);
    }
  };

  const createWorkoutChart = (workouts: any[]) => {
    if (!workoutChartRef.current) return;

    const ctx = workoutChartRef.current.getContext('2d');
    if (!ctx) return;

    // Group by date and sum calories
    const dataByDate = workouts.reduce((acc: any, workout: any) => {
      if (!acc[workout.date]) {
        acc[workout.date] = 0;
      }
      acc[workout.date] += workout.calories_burned;
      return acc;
    }, {});

    const sortedDates = Object.keys(dataByDate).sort();
    const last7Dates = sortedDates.slice(-7);

    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: last7Dates,
        datasets: [{
          label: 'Calories Burned',
          data: last7Dates.map(date => dataByDate[date]),
          backgroundColor: 'rgba(59, 130, 246, 0.5)',
          borderColor: 'rgba(59, 130, 246, 1)',
          borderWidth: 2,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          title: {
            display: true,
            text: 'Workout Calories (Last 7 Days)',
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    chartInstances.current.push(chart);
  };

  const createCalorieChart = (meals: any[]) => {
    if (!calorieChartRef.current) return;

    const ctx = calorieChartRef.current.getContext('2d');
    if (!ctx) return;

    // Group by date and sum calories
    const dataByDate = meals.reduce((acc: any, meal: any) => {
      if (!acc[meal.date]) {
        acc[meal.date] = 0;
      }
      acc[meal.date] += meal.calories;
      return acc;
    }, {});

    const sortedDates = Object.keys(dataByDate).sort();
    const last7Dates = sortedDates.slice(-7);

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: last7Dates,
        datasets: [{
          label: 'Calories Consumed',
          data: last7Dates.map(date => dataByDate[date]),
          backgroundColor: 'rgba(34, 197, 94, 0.2)',
          borderColor: 'rgba(34, 197, 94, 1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          title: {
            display: true,
            text: 'Daily Calorie Intake (Last 7 Days)',
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    chartInstances.current.push(chart);
  };

  const createMoodChart = (moods: any[]) => {
    if (!moodChartRef.current) return;

    const ctx = moodChartRef.current.getContext('2d');
    if (!ctx) return;

    const sortedMoods = moods.sort((a: any, b: any) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    ).slice(-7);

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: sortedMoods.map((m: any) => m.date),
        datasets: [{
          label: 'Energy Level',
          data: sortedMoods.map((m: any) => m.energy_level),
          backgroundColor: 'rgba(168, 85, 247, 0.2)',
          borderColor: 'rgba(168, 85, 247, 1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          title: {
            display: true,
            text: 'Energy Level Trend (Last 7 Days)',
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 10,
          },
        },
      },
    });

    chartInstances.current.push(chart);
  };

  const createBMIChart = (records: any[]) => {
    if (!bmiChartRef.current) return;

    const ctx = bmiChartRef.current.getContext('2d');
    if (!ctx) return;

    const sortedRecords = records.sort((a: any, b: any) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    ).slice(-10);

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: sortedRecords.map((r: any) => r.date),
        datasets: [{
          label: 'BMI',
          data: sortedRecords.map((r: any) => r.bmi),
          backgroundColor: 'rgba(249, 115, 22, 0.2)',
          borderColor: 'rgba(249, 115, 22, 1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          title: {
            display: true,
            text: 'BMI Progress',
          },
        },
        scales: {
          y: {
            beginAtZero: false,
          },
        },
      },
    });

    chartInstances.current.push(chart);
  };

  if (loading) {
    return <div className="p-6">Loading charts...</div>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Progress & Analytics</h1>
        <p className="text-gray-600">Visualize your wellness journey with detailed charts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workout Chart */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="h-64">
            <canvas ref={workoutChartRef}></canvas>
          </div>
        </div>

        {/* Calorie Chart */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="h-64">
            <canvas ref={calorieChartRef}></canvas>
          </div>
        </div>

        {/* Mood Chart */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="h-64">
            <canvas ref={moodChartRef}></canvas>
          </div>
        </div>

        {/* BMI Chart */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="h-64">
            <canvas ref={bmiChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-gray-900 mb-4">💡 Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <p>• Track your progress consistently for better results</p>
          <p>• Maintain a balanced calorie intake and workout routine</p>
          <p>• Monitor your energy levels to optimize your schedule</p>
          <p>• Keep your BMI within the healthy range (18.5 - 24.9)</p>
        </div>
      </div>
    </div>
  );
}
