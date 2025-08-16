import { ThemeProvider } from "@/components/theme-provider";
import { I18nProvider } from "@/components/i18n-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <I18nProvider>
            <header className="w-full py-4 px-6 flex justify-between items-center shadow border-b border-[color:var(--border)]" 
                    style={{ backgroundColor: 'var(--header-bg)' }}>
              <span className="font-bold text-xl tracking-wide text-[color:var(--foreground)]">
                ExamCalculator
              </span>
              <div className="flex gap-3">
                <LanguageToggle />
                <ThemeToggle />
              </div>
            </header>
            <main className="flex-1 w-full max-w-4xl mx-auto p-4">
              {children}
            </main>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
