import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Loader2 } from 'lucide-react';
import { Board } from './components/Board';
import Auth from './auth/Auth';
import { GetProject, ValidateSession, Logout } from '../wailsjs/go/backend/App'
import { models } from '../wailsjs/go/models';

type Project = models.Project;

function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (isAuthenticated && !checkingSession) {
      loadProject();
    }
  }, [isAuthenticated, checkingSession]);

  const checkSession = async () => {
    const token = localStorage.getItem('sessionToken');

    if (token) {
      try {
        // Validate session token
        await ValidateSession(token);
        setIsAuthenticated(true);
      } catch (error) {
        console.log('Session validation failed:', error);
        // Clear invalid token
        localStorage.removeItem('sessionToken');
        setIsAuthenticated(false);
      }
    }

    setCheckingSession(false);
    setLoading(false);
  };

  const handleLogout = async () => {
    const token = localStorage.getItem('sessionToken');
    if (token) {
      try {
        await Logout(token);
      } catch (error) {
        console.error('Logout error:', error);
      }
      localStorage.removeItem('sessionToken');
    }
    setIsAuthenticated(false);
    setProject(null);
  };

  const loadProject = async () => {
    setProject(await GetProject(1));
    setLoading(false);
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth onLoginSuccess={() => setIsAuthenticated(true)} />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No projects found</h2>
          <p className="text-gray-600">Create a project to get started</p>
        </div>
      </div>
    );
  }

  return (
    <Layout projectName={project.name} projectKey={project.key} onLogout={handleLogout}>
      <Board project={project} />
    </Layout>
  );
}

export default App;

