import { Outlet, createRootRoute } from "@tanstack/react-router";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import FloatingDots from "@/components/floating-dots";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <ThemeProvider defaultTheme="dark">
      <html lang="en" className="dark">
        <body className="relative bg-background text-foreground font-sans antialiased min-h-screen">
          {/* floating dots behind everything */}
          <div className="pointer-events-none fixed inset-0 -z-10">
            <FloatingDots />
          </div>

          <Header />

          {/* this outlet will now be either CenteredLayout or FullWidthLayout */}
          <Outlet />

          <footer className="flex justify-center w-full">
            <div className="w-full max-w-3xl px-8">
              <Footer />
            </div>
          </footer>
        </body>
      </html>
    </ThemeProvider>
  );
}
