import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Prediction } from '@/types';
import { Button } from '@/components/ui/button';
import { Upload, Clock, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export function PatientDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPredictions();
  }, []);

  const loadPredictions = () => {
    if (!user) return;

    try {
      setLoading(true);
      const allPredictions = JSON.parse(localStorage.getItem('dermo_predictions') || '[]');
      const userPredictions = allPredictions.filter((p: Prediction) => p.patient_id === user.id);
      setPredictions(userPredictions);
    } catch (error: any) {
      console.error('Error loading predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPredictionColor = (prediction: string) => {
    switch (prediction) {
      case 'Normal': return 'text-green-600 bg-green-50';
      case 'Benign': return 'text-yellow-600 bg-yellow-50';
      case 'Malignant': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {t('dashboard.welcome')}, {user?.username}!
        </h1>
        <p className="text-gray-600">{t('dashboard.patient')}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">Total Scans</h3>
            <Upload className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{predictions.length}</p>
        </div>

        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">Verified</h3>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {predictions.filter(p => p.doctor_verified).length}
          </p>
        </div>

        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">Pending</h3>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {predictions.filter(p => !p.doctor_verified).length}
          </p>
        </div>
      </div>

      <Button
        onClick={() => navigate('/upload')}
        className="medical-gradient text-white mb-8 py-6 px-8 text-lg"
      >
        <Upload className="w-5 h-5 mr-2" />
        {t('dashboard.uploadNew')}
      </Button>

      <div className="glass-card p-6 rounded-xl">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{t('dashboard.myPredictions')}</h2>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : predictions.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No predictions yet. Upload your first skin image to get started!
          </div>
        ) : (
          <div className="space-y-4">
            {predictions.map((pred) => (
              <div
                key={pred.id}
                onClick={() => navigate(`/prediction/${pred.id}`)}
                className="p-4 border rounded-xl hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={pred.original_image_url}
                      alt="Skin scan"
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`status-badge ${getPredictionColor(pred.disease_prediction)}`}>
                          {t(`prediction.${pred.disease_prediction.toLowerCase()}`)}
                        </span>
                        <span className="text-sm text-gray-600">
                          {pred.confidence_score}% {t('prediction.confidence')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {format(new Date(pred.created_at), 'MMM dd, yyyy - hh:mm a')}
                      </p>
                    </div>
                  </div>

                  <div>
                    {pred.doctor_verified ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-5 h-5" />
                        <span className="text-sm font-medium">{t('prediction.verified')}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-yellow-600">
                        <Clock className="w-5 h-5" />
                        <span className="text-sm font-medium">{t('prediction.pending')}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
