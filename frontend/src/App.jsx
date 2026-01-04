import { AuthProvider, useAuth } from './context/AuthContext';
import AdminNotificationManager from './components/AdminNotificationManager';
import UserOrderConsole from './components/UserOrderConsole';
import Login from './pages/Login';

const MainApp = () => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!user) return <Login />;

  return (
    <div className="min-h-screen p-8">
      {/* If Admin, show the notification manager */}
      {user?.role === 'Admin' && <AdminNotificationManager />}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <h1 className="text-5xl font-black bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent italic">
            VOX<span className="text-indigo-500">ORDER</span>
          </h1>
          <p className="text-slate-400 font-medium">Smart Voice-Enabled Food Ordering System</p>
        </header>

        <UserOrderConsole />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-50">
          <div className="glass p-6 rounded-2xl border-slate-800">
            <h3 className="font-bold mb-2">Voice Commands</h3>
            <ul className="text-xs space-y-2 text-slate-400">
              <li>• "I want to order a pizza"</li>
              <li>• "Give me a burger"</li>
            </ul>
          </div>
          <div className="glass p-6 rounded-2xl border-slate-800 text-right">
            <h3 className="font-bold mb-2">Admin Status</h3>
            <p className="text-xs text-indigo-400">🔥 Listening for real-time order broadcasts</p>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
