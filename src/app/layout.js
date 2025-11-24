import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import "./globals.css";
import ThemeProvider from './theme/ThemeProvider';

export const metadata = {
  title: "Portafolio - Israel de la Rosa",
  description: "Portafolio personal de Israel de la Rosa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
