export const metadata = {
  title: "Next.js Auth Example",
  description: "Simple JWT Authentication in Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >{children}</body>
    </html>
  );
}