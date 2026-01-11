import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { validateImage, predictDisease } from '@/lib/ai-service';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Upload, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

export function UploadImage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (!['image/jpeg', 'image/jpg', 'image/png'].includes(selectedFile.type)) {
        toast.error('Please upload a valid image (JPG, PNG)');
        return;
      }
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      toast.error('Please upload an image first');
      return;
    }

    setAnalyzing(true);

    try {
      // Step 1: Pre-validation
      toast.info('Validating image quality...');
      const validationResult = await validateImage(file);

      if (!validationResult.overall_valid) {
        toast.error(t('upload.validation.failed'));
        toast.error(validationResult.message || 'Image does not meet quality standards');
        setAnalyzing(false);
        return;
      }

      toast.success(t('upload.validation.success'));

      // Step 2: Convert image to base64 for local storage
      const reader = new FileReader();
      const imageDataUrl = await new Promise<string>((resolve) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });

      // Step 3: AI Prediction
      toast.info('Running AI analysis...');
      const prediction = await predictDisease(file);

      // Step 4: Save prediction to localStorage
      const predictionId = `pred_${Date.now()}`;
      const newPrediction = {
        id: predictionId,
        patient_id: user!.id,
        original_image_url: imageDataUrl,
        heatmap_image_url: prediction.heatmap_url,
        pre_validation_result: validationResult,
        disease_prediction: prediction.disease_prediction,
        confidence_score: prediction.confidence_score,
        doctor_verified: false,
        doctor_remarks: null,
        verified_by: null,
        verified_at: null,
        created_at: new Date().toISOString(),
      };

      // Get existing predictions
      const existingPredictions = JSON.parse(localStorage.getItem('dermo_predictions') || '[]');
      existingPredictions.push(newPrediction);
      localStorage.setItem('dermo_predictions', JSON.stringify(existingPredictions));

      toast.success('Analysis complete!');
      navigate(`/prediction/${predictionId}`);
    } catch (error: any) {
      console.error('Analysis error:', error);
      toast.error(error.message || 'Analysis failed');
      setAnalyzing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="glass-card p-8 rounded-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('upload.title')}</h1>
        <p className="text-gray-600 mb-8">
          Upload a clear image of your skin for AI-powered analysis
        </p>

        {/* Upload Area */}
        <div className="mb-8">
          <label
            htmlFor="file-upload"
            className="block border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-500 transition-colors cursor-pointer"
          >
            {preview ? (
              <div>
                <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg mb-4" />
                <p className="text-sm text-gray-600">{file?.name}</p>
              </div>
            ) : (
              <div>
                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-lg font-medium text-gray-700 mb-2">{t('upload.dragDrop')}</p>
                <p className="text-sm text-gray-500">{t('upload.formats')}</p>
              </div>
            )}
            <input
              id="file-upload"
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Quality Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Image Quality Guidelines
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Ensure good lighting (natural daylight is best)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Keep the camera steady and focused on the skin area</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Capture the affected area clearly without obstructions</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Avoid blurry or overly dark images</span>
            </li>
          </ul>
        </div>

        {/* Analyze Button */}
        <Button
          onClick={handleAnalyze}
          disabled={!file || analyzing}
          className="w-full medical-gradient text-white py-6 text-lg font-semibold"
        >
          {analyzing ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              {t('upload.analyzing')}
            </>
          ) : (
            <>
              <Upload className="w-5 h-5 mr-2" />
              {t('upload.analyze')}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
