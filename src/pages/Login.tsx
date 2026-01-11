import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Stethoscope, Mail, UserCircle } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!formData.name || !formData.email) {
        toast.error('Please enter your name and email');
        setLoading(false);
        return;
      }

      // Create user ID from email
      const userId = formData.email.toLowerCase().replace(/[^a-z0-9]/g, '_');

      // Save user to localStorage
      login({
        id: userId,
        email: formData.email,
        username: formData.name,
        role: 'patient',
      });

      toast.success(`Welcome, ${formData.name}!`);
      navigate('/');
    } catch (error: any) {
      toast.error(error.message || 'Failed to enter dashboard');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 medical-gradient items-center justify-center p-12">
        <div className="text-center text-white">
          <div className="inline-flex p-6 bg-white/20 backdrop-blur-lg rounded-3xl mb-8">
            <Stethoscope className="w-24 h-24" />
          </div>
          <h1 className="text-5xl font-bold mb-4">DERMO CARE</h1>
          <p className="text-xl text-blue-100 mb-8">AI-Powered Skin Disease Detection</p>
          <div className="space-y-3 text-left max-w-md mx-auto">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <p>Instant AI analysis with explainable heatmaps</p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <p>Doctor verification for accurate diagnosis</p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <p>Bilingual support (English & Tamil)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="glass-card p-8 rounded-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Enter DERMO CARE
              </h2>
              <p className="text-gray-600">
                Enter your name and email to access the dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-10 py-6 text-base"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 py-6 text-base"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full medical-gradient text-white py-6 text-lg font-semibold mt-6"
                disabled={loading}
              >
                {loading ? 'Entering Dashboard...' : 'Enter Dashboard'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>Your information is used for medical record purposes only</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
