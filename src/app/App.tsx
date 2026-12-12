import { SmoothScroll, CustomCursor } from './motion';
import OnePage from './OnePage';
import { ThemeProvider } from './context/theme-context';
import { LanguageProvider } from './context/language-context';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SmoothScroll>
          <OnePage />
        </SmoothScroll>
        <CustomCursor />
      </LanguageProvider>
    </ThemeProvider>
  );
}
