import "./globals.css";

export const metadata = {
  title: "Clientes | Panel de gestión",
  description: "CRUD sencillo de clientes con Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
