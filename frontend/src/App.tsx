import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
// import { Board } from './components/Board';
import { Loader2 } from 'lucide-react';
import type { Project } from './lib/type';
import { Board } from './components/Board';

function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  const dumyProject: Project = {
    id: '1',
    name: 'Dumy Project',
    description: 'Dumy Project Description',
    key: 'DUMY',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  useEffect(() => {
    loadProject();
  }, []);

  const loadProject = async () => {
    setProject(dumyProject);
    setLoading(false);
  };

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
    <Layout projectName={project.name} projectKey={project.key}>
      <Board project={project} />
    </Layout>
  );
}

export default App;
