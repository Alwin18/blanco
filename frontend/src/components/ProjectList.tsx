import { useEffect, useState } from 'react';
import { Loader2, FolderKanban, Plus } from 'lucide-react';
import { GetAllProjects } from '../../wailsjs/go/backend/App';
import { models } from '../../wailsjs/go/models';

type Project = models.Project;

interface ProjectListProps {
    onSelectProject: (project: Project) => void;
}

export function ProjectList({ onSelectProject }: ProjectListProps) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            const allProjects = await GetAllProjects();
            setProjects(allProjects);
        } catch (error) {
            console.error('Failed to load projects:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
        );
    }

    if (projects.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
                <div className="text-center max-w-md">
                    <FolderKanban className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">No Projects Yet</h2>
                    <p className="text-gray-600 mb-6">
                        Get started by creating your first project
                    </p>
                    <button
                        className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        <span>Create Project</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Projects</h1>
                    <p className="text-gray-600">Select a project to get started</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <button
                            key={project.id}
                            onClick={() => onSelectProject(project)}
                            className="bg-white rounded-xl border-2 border-gray-200 p-6 text-left hover:border-blue-500 hover:shadow-lg transition-all group"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                                    <FolderKanban className="w-6 h-6 text-blue-600" />
                                </div>
                                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                    {project.key}
                                </span>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                {project.name}
                            </h3>

                            {project.description && (
                                <p className="text-sm text-gray-600 line-clamp-2">
                                    {project.description}
                                </p>
                            )}
                        </button>
                    ))}

                    {/* Add Project Card */}
                    <button
                        className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-6 text-left hover:border-blue-500 hover:bg-blue-50 transition-all flex flex-col items-center justify-center min-h-[200px] group"
                    >
                        <div className="p-3 bg-gray-100 rounded-lg group-hover:bg-blue-100 transition-colors mb-3">
                            <Plus className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-600 group-hover:text-blue-600">
                            Create New Project
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
