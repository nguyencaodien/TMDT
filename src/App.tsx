import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import ArtDetails from './pages/ArtDetails';
import UploadArt from './pages/UploadArt';
import Profile from './pages/Profile';
import { AuthProvider } from './AuthContext';
import { ErrorBoundary } from './ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-background font-sans antialiased">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/auctions" element={<Marketplace />} />
                <Route path="/art/:id" element={<ArtDetails />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/upload" element={<UploadArt />} />
              </Routes>
            </main>
            <Footer />
            <Toaster position="top-center" />
          </div>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}
