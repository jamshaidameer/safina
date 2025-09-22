import "./globals.css";

export const metadata = {
  title: "Safina Sugar Mills Lalian",
  description: "Official website of Safina Sugar Mills (Thal Industries)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
        {children}
      </body>
    </html>
  );
}
