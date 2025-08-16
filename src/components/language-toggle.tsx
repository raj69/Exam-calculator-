'use client'
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { currentLanguage, toggleLanguage, mounted } = useLanguage();
  
  if (!mounted) {
    return <div className="w-20 h-9 bg-gray-200 rounded animate-pulse"></div>;
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="font-medium transition-all"
    >
      {currentLanguage === 'hi' ? '🇺🇸 EN' : '🇮🇳 हि'}
    </Button>
  );
}
