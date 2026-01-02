
import React, { useState } from 'react';
import { Project, SiteSettings, Category } from '../types';
import { Plus, Edit2, Trash2, Save, X, Eye } from 'lucide-react';

interface AdminProps {
  projects: Project[];
  settings: SiteSettings;
  onUpdateProjects: (projects: Project[]) => void;
  onUpdateSettings: (settings: SiteSettings) => void;
}

const Admin: React.FC<AdminProps> = ({ projects, settings, onUpdateProjects, onUpdateSettings }) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'settings'>('projects');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Site Settings local state
  const [localSettings, setLocalSettings] = useState(settings);

  const handleDelete = (id: string) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      onUpdateProjects(projects.filter(p => p.id !== id));
    }
  };

  const handleSaveProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updated: Project = {
      id: editingProject?.id || Date.now().toString(),
      title: formData.get('title') as string,
      category: formData.get('category') as Category,
      client: formData.get('client') as string,
      videoUrl: formData.get('videoUrl') as string,
      thumbnail: formData.get('thumbnail') as string,
      description: formData.get('description') as string,
      featured: formData.get('featured') === 'on',
    };

    if (isAdding) {
      onUpdateProjects([...projects, updated]);
    } else {
      onUpdateProjects(projects.map(p => p.id === updated.id ? updated : p));
    }
    setEditingProject(null);
    setIsAdding(false);
  };

  const handleSaveSettings = () => {
    onUpdateSettings(localSettings);
    alert('설정이 저장되었습니다.');
  };

  return (
    <div className="cinematic-reveal min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-bold uppercase tracking-widest">Admin Dashboard</h1>
          <div className="flex space-x-2">
            <button 
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-2 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'projects' ? 'bg-black text-white' : 'bg-white text-black border border-gray-200'}`}
            >
              Projects
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`px-6 py-2 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black border border-gray-200'}`}
            >
              Settings
            </button>
          </div>
        </div>

        {activeTab === 'projects' ? (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button 
                onClick={() => { setIsAdding(true); setEditingProject(null); }}
                className="flex items-center space-x-2 bg-black text-white px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-gray-800 transition-all"
              >
                <Plus size={16} />
                <span>New Project</span>
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gray-400">Title</th>
                    <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gray-400">Category</th>
                    <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gray-400">Featured</th>
                    <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-gray-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-4">
                          <img src={p.thumbnail} className="w-12 h-12 object-cover rounded" alt="" />
                          <div>
                            <p className="font-bold text-sm uppercase">{p.title}</p>
                            <p className="text-xs text-gray-400">{p.client}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs uppercase tracking-widest">{p.category}</td>
                      <td className="px-6 py-4">
                        {p.featured ? (
                          <span className="bg-black text-white text-[8px] px-2 py-1 uppercase tracking-widest font-bold">Featured</span>
                        ) : (
                          <span className="text-gray-300 text-[8px] uppercase tracking-widest">Normal</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end space-x-2">
                          <button 
                            onClick={() => { setEditingProject(p); setIsAdding(false); }}
                            className="p-2 hover:bg-black hover:text-white rounded transition-all"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => handleDelete(p.id)}
                            className="p-2 hover:bg-red-500 hover:text-white rounded transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white p-12 rounded-lg shadow-sm border border-gray-100 space-y-8 max-w-3xl mx-auto">
            <h2 className="text-xl font-bold uppercase tracking-widest border-b border-gray-100 pb-4">General Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Site Title</label>
                <input 
                  type="text" 
                  value={localSettings.siteTitle} 
                  onChange={(e) => setLocalSettings({...localSettings, siteTitle: e.target.value})}
                  className="w-full border border-gray-200 p-3 rounded outline-none focus:border-black transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Contact Email</label>
                <input 
                  type="email" 
                  value={localSettings.email} 
                  onChange={(e) => setLocalSettings({...localSettings, email: e.target.value})}
                  className="w-full border border-gray-200 p-3 rounded outline-none focus:border-black transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Phone</label>
                <input 
                  type="text" 
                  value={localSettings.phone} 
                  onChange={(e) => setLocalSettings({...localSettings, phone: e.target.value})}
                  className="w-full border border-gray-200 p-3 rounded outline-none focus:border-black transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Philosophy (Korean)</label>
              <textarea 
                rows={4}
                value={localSettings.philosophy} 
                onChange={(e) => setLocalSettings({...localSettings, philosophy: e.target.value})}
                className="w-full border border-gray-200 p-3 rounded outline-none focus:border-black transition-all resize-none"
              />
            </div>

            <h2 className="text-xl font-bold uppercase tracking-widest border-b border-gray-100 pt-8 pb-4">Social Links</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 w-24">Instagram</label>
                <input 
                  type="text" 
                  value={localSettings.instagram} 
                  onChange={(e) => setLocalSettings({...localSettings, instagram: e.target.value})}
                  className="flex-1 border border-gray-200 p-2 rounded"
                />
              </div>
              <div className="flex items-center space-x-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 w-24">Vimeo</label>
                <input 
                  type="text" 
                  value={localSettings.vimeo} 
                  onChange={(e) => setLocalSettings({...localSettings, vimeo: e.target.value})}
                  className="flex-1 border border-gray-200 p-2 rounded"
                />
              </div>
              <div className="flex items-center space-x-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 w-24">Youtube</label>
                <input 
                  type="text" 
                  value={localSettings.youtube} 
                  onChange={(e) => setLocalSettings({...localSettings, youtube: e.target.value})}
                  className="flex-1 border border-gray-200 p-2 rounded"
                />
              </div>
            </div>

            <div className="pt-10">
              <button 
                onClick={handleSaveSettings}
                className="w-full bg-black text-white py-4 font-bold uppercase tracking-[0.3em] flex items-center justify-center space-x-2 hover:bg-gray-800 transition-all"
              >
                <Save size={18} />
                <span>Save Settings</span>
              </button>
            </div>
          </div>
        )}

        {/* Modal for Edit/Add Project */}
        {(editingProject || isAdding) && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-2xl rounded-lg overflow-hidden cinematic-reveal">
              <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold uppercase tracking-widest">{isAdding ? 'New Project' : 'Edit Project'}</h3>
                <button onClick={() => { setEditingProject(null); setIsAdding(false); }} className="p-2 hover:bg-gray-100 rounded">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSaveProject} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Title</label>
                    <input name="title" required defaultValue={editingProject?.title} className="w-full border border-gray-200 p-3 rounded" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Client</label>
                    <input name="client" required defaultValue={editingProject?.client} className="w-full border border-gray-200 p-3 rounded" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Category</label>
                    <select name="category" defaultValue={editingProject?.category || 'Commercial'} className="w-full border border-gray-200 p-3 rounded">
                      <option>Commercial</option>
                      <option>Music Video</option>
                      <option>Documentary</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Featured</label>
                    <div className="flex items-center space-x-2 p-3">
                      <input type="checkbox" name="featured" defaultChecked={editingProject?.featured} className="w-5 h-5 accent-black" />
                      <span className="text-sm">Show on Home Page</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Thumbnail URL</label>
                  <input name="thumbnail" required defaultValue={editingProject?.thumbnail} className="w-full border border-gray-200 p-3 rounded" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Vimeo/YouTube URL</label>
                  <input name="videoUrl" required defaultValue={editingProject?.videoUrl} className="w-full border border-gray-200 p-3 rounded" placeholder="https://player.vimeo.com/video/..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Description</label>
                  <textarea name="description" rows={3} defaultValue={editingProject?.description} className="w-full border border-gray-200 p-3 rounded resize-none" />
                </div>
                <div className="pt-4">
                  <button type="submit" className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
                    {isAdding ? 'Create Project' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
