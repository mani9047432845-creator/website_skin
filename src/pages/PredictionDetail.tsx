import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Prediction } from '@/types';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

export function PredictionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPrediction();
  }, [id]);

  const loadPrediction = () => {
    if (!id) return;

    try {
      setLoading(true);
      const allPredictions = JSON.parse(localStorage.getItem('dermo_predictions') || '[]');
      const found = allPredictions.find((p: Prediction) => p.id === id);
      
      if (!found) {
        setPrediction(null);
      } else {
        setPrediction(found);
      }
    } catch (error: any) {
      console.error('Error loading prediction:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">Loading...</div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12 text-gray-500">Prediction not found</div>
      </div>
    );
  }

  const getPredictionStyle = () => {
    switch (prediction.disease_prediction) {
      case 'Normal':
        return {
          gradient: 'bg-gradient-success',
          icon: CheckCircle,
          textColor: 'text-green-600',
          bgColor: 'bg-green-50',
        };
      case 'Benign':
        return {
          gradient: 'bg-gradient-warning',
          icon: AlertTriangle,
          textColor: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
        };
      case 'Malignant':
        return {
          gradient: 'bg-gradient-danger',
          icon: AlertTriangle,
          textColor: 'text-red-600',
          bgColor: 'bg-red-50',
        };
      default:
        return {
          gradient: 'bg-gradient-medical',
          icon: Clock,
          textColor: 'text-gray-600',
          bgColor: 'bg-gray-50',
        };
    }
  };

  const style = getPredictionStyle();
  const Icon = style.icon;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className={`${style.gradient} text-white p-8 rounded-2xl mb-8`}>
        <div className="flex items-center gap-4 mb-4">
          <Icon className="w-12 h-12" />
          <div>
            <h1 className="text-3xl font-bold">
              {t(`prediction.${prediction.disease_prediction.toLowerCase()}`)}
            </h1>
            <p className="text-white/80">{t('prediction.confidence')}: {prediction.confidence_score}%</p>
          </div>
        </div>
        <p className="text-lg">{format(new Date(prediction.created_at), 'MMMM dd, yyyy - hh:mm a')}</p>
      </div>

      {/* Images Comparison */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6 rounded-xl">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t('prediction.originalImage')}</h2>
          <img
            src={prediction.original_image_url}
            alt="Original"
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        <div className="glass-card p-6 rounded-xl">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t('prediction.heatmapAnalysis')}</h2>
          {prediction.heatmap_image_url ? (
            <img
              src={prediction.heatmap_image_url}
              alt="Heatmap"
              className="w-full rounded-lg shadow-lg"
            />
          ) : (
            <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
              Heatmap not available
            </div>
          )}
        </div>
      </div>

      {/* Medical Guidance */}
      <div className={`${style.bgColor} border-2 border-${style.textColor.replace('text-', '')} rounded-xl p-6 mb-8`}>
        <h2 className="text-xl font-bold text-gray-900 mb-4">{t('prediction.guidance')}</h2>
        <p className={`text-lg ${style.textColor}`}>
          {t(`guidance.${prediction.disease_prediction.toLowerCase()}`)}
        </p>
      </div>

      {/* Doctor Verification */}
      <div className="glass-card p-6 rounded-xl">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {prediction.doctor_verified ? t('prediction.verified') : t('prediction.pending')}
        </h2>
        
        {prediction.doctor_verified ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle className="w-6 h-6" />
              <span className="font-semibold">Verified by doctor</span>
            </div>
            {prediction.doctor_remarks && (
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="font-medium text-gray-700 mb-2">{t('prediction.doctorRemarks')}:</p>
                <p className="text-gray-800">{prediction.doctor_remarks}</p>
              </div>
            )}
            <p className="text-sm text-gray-500">
              Verified on {format(new Date(prediction.verified_at!), 'MMM dd, yyyy - hh:mm a')}
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-yellow-600">
            <Clock className="w-6 h-6" />
            <span>Waiting for doctor verification...</span>
          </div>
        )}
      </div>

      {/* Validation Details */}
      <div className="glass-card p-6 rounded-xl mt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Image Quality Metrics</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Clarity Score</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(prediction.pre_validation_result.clarity_score * 100)}%
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Lighting Score</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(prediction.pre_validation_result.lighting_score * 100)}%
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Focus Score</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(prediction.pre_validation_result.focus_score * 100)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
