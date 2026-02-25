import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { GalleryProvider } from './context/GalleryContext';
import { EnquiryProvider } from './context/EnquiryContext';
import { ServicesProvider } from './context/ServicesContext';
import { PackagesProvider } from './context/PackagesContext';
import Home from './pages/Home';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import GalleryManagement from './pages/admin/GalleryManagement';
import EnquiryManagement from './pages/admin/EnquiryManagement';
import ServicesManagement from './pages/admin/ServicesManagement';
import PackagesManagement from './pages/admin/PackagesManagement';
import Settings from './pages/admin/Settings';
import './index.css';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
};

// App with Providers
function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<Login />} />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/services"
        element={
          <ProtectedRoute>
            <ServicesManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/packages"
        element={
          <ProtectedRoute>
            <PackagesManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/gallery"
        element={
          <ProtectedRoute>
            <GalleryManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/enquiries"
        element={
          <ProtectedRoute>
            <EnquiryManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <ServicesProvider>
          <PackagesProvider>
            <GalleryProvider>
              <EnquiryProvider>
                <AuthProvider>
                  <AppRoutes />
                </AuthProvider>
              </EnquiryProvider>
            </GalleryProvider>
          </PackagesProvider>
        </ServicesProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}

export default App;

