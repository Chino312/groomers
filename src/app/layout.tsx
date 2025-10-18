import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import FeedbackButton from "./components/Feedback/Feedback";
import { SearchProvider } from "./context/SearchContext";
import { FilterProvider } from "./context/FilterContext";
import { AuthProvider } from "./context/AuthContext";
import "./globals.css";

export const metadata = {
  title: "Dog Groomers App",
  description: "Search for local dog groomers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative min-h-screen flex flex-col">
        {/* Wrap your client providers */}
        <AuthProvider>
          <SearchProvider>
            <FilterProvider>
              <Header />
              <main className="flex-1 overflow-y-auto">{children}</main>
              <Footer />
              <FeedbackButton />
            </FilterProvider>
          </SearchProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
