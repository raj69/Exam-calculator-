'use client'
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, BookOpen, TrendingUp, Clock } from 'lucide-react';

export default function HomePage() {
  const { t, mounted } = useLanguage();

  if (!mounted) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-[color:var(--foreground)]">
          {t('common.welcome')}
        </h1>
        <p className="text-lg text-[color:var(--foreground)] opacity-80">
          {t('common.offline')} • Fast • Free • Private
        </p>
        <div className="flex justify-center gap-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            ✓ {t('common.offline')}
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            🇮🇳 Hindi + English
          </span>
        </div>
      </div>

      {/* Calculator Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-600" />
              {t('calculators.cgpa_to_percentage')}
            </CardTitle>
            <CardDescription>
              Convert CGPA to percentage with board-specific multipliers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              {t('common.calculate')}
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-green-600" />
              {t('calculators.marks_to_percentage')}
            </CardTitle>
            <CardDescription>
              Calculate percentage from marks with subject-wise breakdown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              {t('common.calculate')}
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-600" />
              {t('calculators.negative_marking')}
            </CardTitle>
            <CardDescription>
              JEE, NEET, SSC negative marking score calculator
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              {t('common.calculate')}
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-600" />
              {t('calculators.attempt_planner')}
            </CardTitle>
            <CardDescription>
              Plan your exam strategy with time and accuracy analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              {t('common.calculate')}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Test Section to Verify Translation */}
      <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="text-blue-900 dark:text-blue-100">
            🧪 Translation Test
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><strong>Current Language:</strong> {t('common.language_toggle')}</p>
          <p><strong>Welcome Message:</strong> {t('common.welcome')}</p>
          <p><strong>CGPA Calculator:</strong> {t('calculators.cgpa_to_percentage')}</p>
          <p><strong>Calculate Button:</strong> {t('common.calculate')}</p>
          <p><strong>Reset Button:</strong> {t('common.reset')}</p>
          <p><strong>Share Button:</strong> {t('common.share')}</p>
        </CardContent>
      </Card>

      {/* Features Section */}
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-semibold">
          Why Choose ExamCalculator?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="space-y-2">
            <div className="text-2xl">🔒</div>
            <p className="font-medium">100% Private</p>
            <p className="text-gray-600 dark:text-gray-400">
              Your data never leaves your device
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">⚡</div>
            <p className="font-medium">Lightning Fast</p>
            <p className="text-gray-600 dark:text-gray-400">
              Instant calculations, works offline
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">🎯</div>
            <p className="font-medium">Exam Specific</p>
            <p className="text-gray-600 dark:text-gray-400">
              Built for Indian education system
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
