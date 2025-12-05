import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Loader2 } from 'lucide-react';
import { Board } from './components/Board';
import { ProjectList } from './components/ProjectList';
import Auth from './auth/Auth';
import { ValidateSession, Logout } from '../wailsjs/go/backend/App'
import { models } from '../wailsjs/go/models';

type Project = models.Project;

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    checkSession();
  }, []);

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
    setSelectedProject(null);
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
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

  // Show project list if no project selected
  if (!selectedProject) {
    return (
      <Layout onLogout={handleLogout}>
        <ProjectList onSelectProject={handleSelectProject} />
      </Layout>
    );
  }

  // Show board with selected project
  return (
    <Layout
      projectName={selectedProject.name}
      projectKey={selectedProject.key}
      onLogout={handleLogout}
      onBackToProjects={handleBackToProjects}
    >
      <Board project={selectedProject} />
    </Layout>
  );
}

export default App;
