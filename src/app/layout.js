import "./globals.css";

export const metadata = {
  title: "Misión 6 · Nextjs",
  description: "aplicación con nextjs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
