import "./globals.css";

export const metadata = {
  title: "Bom dia!",
  description: "Uma saudação para amantes do café da manhã.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
