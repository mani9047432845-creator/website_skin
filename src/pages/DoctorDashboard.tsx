import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Prediction } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { CheckCircle, Clock, User } from 'lucide-react';
import { format } from 'date-fns';

export function DoctorDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
  const [remarks, setRemarks] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPredictions();
  }, []);

  const loadPredictions = () => {
    try {
      setLoading(true);
      const allPredictions = JSON.parse(localStorage.getItem('dermo_predictions') || '[]');
      setPredictions(allPredictions);
    } catch (error: any) {
      console.error('Error loading predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = () => {
    if (!selectedPrediction) return;

    setVerifying(true);

    try {
      // Update prediction in localStorage
      const allPredictions = JSON.parse(localStorage.getItem('dermo_predictions') || '[]');
      const updatedPredictions = allPredictions.map((p: Prediction) => {
        if (p.id === selectedPrediction.id) {
          return {
            ...p,
            doctor_verified: true,
            doctor_remarks: remarks || null,
            verified_by: user!.id,
            verified_at: new Date().toISOString(),
          };
        }
        return p;
      });
      
      localStorage.setItem('dermo_predictions', JSON.stringify(updatedPredictions));

      toast.success('Prediction verified successfully');
      setSelectedPrediction(null);
      setRemarks('');
      loadPredictions();
    } catch (error: any) {
      console.error('Error verifying prediction:', error);
      toast.error('Failed to update verification status');
    } finally {
      setVerifying(false);
    }
  };

  const pendingCount = predictions.filter(p => !p.doctor_verified).length;
  const verifiedCount = predictions.filter(p => p.doctor_verified).length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('dashboard.doctor')}</h1>
        <p className="text-gray-600">Review and verify AI predictions</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">Total Predictions</h3>
            <User className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{predictions.length}</p>
        </div>

        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">{t('dashboard.pendingVerification')}</h3>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{pendingCount}</p>
        </div>

        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">Verified</h3>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{verifiedCount}</p>
        </div>
      </div>

      <div className="glass-card p-6 rounded-xl">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{t('dashboard.allPredictions')}</h2>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : predictions.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No predictions available</div>
        ) : (
          <div className="space-y-4">
            {predictions.map((pred) => (
              <div
                key={pred.id}
                className="p-4 border rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <img
                      src={pred.original_image_url}
                      alt="Scan"
                      className="w-20 h-20 rounded-lg object-cover cursor-pointer"
                      onClick={() => navigate(`/prediction/${pred.id}`)}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`status-badge ${
                          pred.disease_prediction === 'Normal' ? 'text-green-600 bg-green-50' :
                          pred.disease_prediction === 'Benign' ? 'text-yellow-600 bg-yellow-50' :
                          'text-red-600 bg-red-50'
                        }`}>
                          {t(`prediction.${pred.disease_prediction.toLowerCase()}`)}
                        </span>
                        <span className="text-sm text-gray-600">
                          {pred.confidence_score}% confidence
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {format(new Date(pred.created_at), 'MMM dd, yyyy - hh:mm a')}
                      </p>
                    </div>
                  </div>

                  <div>
                    {pred.doctor_verified ? (
                      <div className="text-green-600 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        <span className="text-sm font-medium">{t('prediction.verified')}</span>
                      </div>
                    ) : (
                      <Button
                        onClick={() => setSelectedPrediction(pred)}
                        className="medical-gradient text-white"
                      >
                        {t('doctor.verify')}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Verification Modal */}
      {selectedPrediction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="glass-card p-8 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Verify Prediction</h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <img
                src={selectedPrediction.original_image_url}
                alt="Original"
                className="w-full rounded-lg"
              />
              {selectedPrediction.heatmap_image_url && (
                <img
                  src={selectedPrediction.heatmap_image_url}
                  alt="Heatmap"
                  className="w-full rounded-lg"
                />
              )}
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">AI Prediction</p>
              <div className="flex items-center gap-2">
                <span className={`status-badge ${
                  selectedPrediction.disease_prediction === 'Normal' ? 'text-green-600 bg-green-50' :
                  selectedPrediction.disease_prediction === 'Benign' ? 'text-yellow-600 bg-yellow-50' :
                  'text-red-600 bg-red-50'
                }`}>
                  {selectedPrediction.disease_prediction}
                </span>
                <span className="text-sm text-gray-600">
                  {selectedPrediction.confidence_score}% confidence
                </span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('doctor.remarks')} (Optional)
              </label>
              <Input
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder={t('doctor.addRemarks')}
                className="w-full"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleVerify}
                disabled={verifying}
                className="flex-1 medical-gradient text-white"
              >
                {verifying ? t('doctor.verifying') : t('doctor.verify')}
              </Button>
              <Button
                onClick={() => {
                  setSelectedPrediction(null);
                  setRemarks('');
                }}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
