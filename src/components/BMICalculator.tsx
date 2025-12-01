import { useEffect, useState } from 'react';
import { bmiAPI } from '../utils/api';
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react';

export function BMICalculator() {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [currentBMI, setCurrentBMI] = useState<number | null>(null);
  const [bmiCategory, setBMICategory] = useState('');

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const response = await bmiAPI.getAll();
      const sorted = (response.records || []).sort(
        (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setRecords(sorted);
    } catch (error) {
      console.error('Failed to load BMI records:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateBMI = () => {
    if (!weight || !height) return;

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (weightNum <= 0 || heightNum <= 0) {
      alert('Please enter valid weight and height');
      return;
    }

    const heightInMeters = heightNum / 100;
    const bmi = weightNum / (heightInMeters * heightInMeters);
    setCurrentBMI(parseFloat(bmi.toFixed(2)));

    // Determine category
    if (bmi < 18.5) {
      setBMICategory('Underweight');
    } else if (bmi < 25) {
      setBMICategory('Normal weight');
    } else if (bmi < 30) {
      setBMICategory('Overweight');
    } else {
      setBMICategory('Obese');
    }
  };

  const saveBMI = async () => {
    if (!weight || !height || currentBMI === null) {
      alert('Please calculate BMI first');
      return;
    }

    try {
      await bmiAPI.create({
        weight: parseFloat(weight),
        height: parseFloat(height),
        date: new Date().toISOString().split('T')[0],
      });

      setWeight('');
      setHeight('');
      setCurrentBMI(null);
      setBMICategory('');
      loadRecords();
    } catch (error) {
      console.error('Failed to save BMI:', error);
      alert('Failed to save BMI record. Please try again.');
    }
  };

  const getBMIColor = (bmi: number) => {
    if (bmi < 18.5) return 'text-blue-600';
    if (bmi < 25) return 'text-green-600';
    if (bmi < 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getBMICategoryColor = (bmi: number) => {
    if (bmi < 18.5) return 'bg-blue-100 text-blue-800';
    if (bmi < 25) return 'bg-green-100 text-green-800';
    if (bmi < 30) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getBMITrend = () => {
    if (records.length < 2) return null;
    const latest = records[0].bmi;
    const previous = records[1].bmi;
    const diff = latest - previous;
    return {
      direction: diff > 0 ? 'up' : 'down',
      value: Math.abs(diff).toFixed(2),
    };
  };

  const trend = getBMITrend();

  if (loading) {
    return <div className="p-6">Loading BMI calculator...</div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">BMI Calculator</h1>
        <p className="text-gray-600">Calculate and track your Body Mass Index</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calculator */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Calculator className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-gray-900">Calculate BMI</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="70"
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="175"
                step="0.1"
              />
            </div>

            <button
              onClick={calculateBMI}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Calculate BMI
            </button>

            {currentBMI !== null && (
              <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                <p className="text-blue-900 text-sm mb-2">Your BMI</p>
                <h2 className={`${getBMIColor(currentBMI)} mb-3`}>{currentBMI}</h2>
                <span className={`px-4 py-2 rounded-full text-sm ${getBMICategoryColor(currentBMI)}`}>
                  {bmiCategory}
                </span>
                <button
                  onClick={saveBMI}
                  className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save Record
                </button>
              </div>
            )}
          </div>

          {/* BMI Categories Reference */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700 mb-3">BMI Categories:</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Underweight</span>
                <span className="text-blue-600">&lt; 18.5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Normal weight</span>
                <span className="text-green-600">18.5 - 24.9</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Overweight</span>
                <span className="text-yellow-600">25 - 29.9</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Obese</span>
                <span className="text-red-600">≥ 30</span>
              </div>
            </div>
          </div>
        </div>

        {/* History & Trend */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <h2 className="text-gray-900 mb-6">BMI History</h2>

          {records.length > 0 && trend && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Trend</span>
                <div className="flex items-center gap-2">
                  {trend.direction === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-red-600" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-green-600" />
                  )}
                  <span className={trend.direction === 'up' ? 'text-red-600' : 'text-green-600'}>
                    {trend.value}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {records.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No BMI records yet. Calculate and save your first BMI!
              </p>
            ) : (
              records.map((record, index) => (
                <div
                  key={record.id}
                  className={`p-4 rounded-lg ${
                    index === 0 ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-2xl ${getBMIColor(record.bmi)}`}>
                      {record.bmi}
                    </span>
                    <span className="text-sm text-gray-500">{record.date}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Weight: {record.weight} kg</span>
                    <span>Height: {record.height} cm</span>
                  </div>
                  {index === 0 && (
                    <div className="mt-2">
                      <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                        Latest
                      </span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}