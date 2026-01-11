import { Languages, LogOut, Stethoscope } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export function Header() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 glass-card border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 medical-gradient rounded-xl">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">DERMO CARE</h1>
              <p className="text-xs text-gray-600">AI Skin Disease Detection</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-700">{user.username}</span>
                <span className="text-xs text-gray-500">({user.role})</span>
              </div>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
              className="gap-2"
            >
              <Languages className="w-4 h-4" />
              <span className="font-semibold">{language === 'en' ? 'த' : 'EN'}</span>
            </Button>

            {user && (
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">{t('dashboard.logout')}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
