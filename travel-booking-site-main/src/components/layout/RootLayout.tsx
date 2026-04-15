import { Outlet } from "react-router-dom";
import Footer from "../Footer";
import Header from "../Header";

export function RootLayout() {
  return (
    <body className="min-h-screen flex flex-col bg-muted">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </body>
  );
}
