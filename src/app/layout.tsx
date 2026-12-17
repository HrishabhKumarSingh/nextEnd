export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav>My Website</nav>
        {children}
        <footer>Copyright 2026</footer>
      </body>
    </html>
  );
}