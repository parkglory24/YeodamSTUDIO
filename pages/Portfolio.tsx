
import React, { useState } from 'react';
import { Project, Category } from '../types';
import { X } from 'lucide-react';

interface PortfolioProps {
  projects: Project[];
}

const Portfolio: React.FC<PortfolioProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: Category[] = ['All', 'Commercial', 'Music Video', 'Documentary'];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="cinematic-reveal py-32 px-10 max-w-[1800px] mx-auto min-h-screen bg-white">
      <header className="mb-40 flex flex-col md:flex-row justify-between items-end gap-10">
        <div className="space-y-4">
          <span className="text-[10px] tracking-[0.6em] text-gray-300 uppercase font-light">Catalogue</span>
          <h1 className="text-5xl md:text-7xl font-extralight tracking-tight uppercase">Exhibition</h1>
        </div>
        
        {/* Gallery Filter */}
        <div className="flex flex-wrap gap-12 items-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] uppercase tracking-[0.4em] transition-all duration-700 ${
                activeCategory === cat 
                  ? 'text-black border-b border-black pb-2' 
                  : 'text-gray-300 hover:text-black pb-2'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Gallery Grid - Spaced out */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            className="group cursor-pointer space-y-10"
            onClick={() => setSelectedProject(project)}
          >
            <div className="aspect-[4/5] overflow-hidden bg-gray-50 white-cube-border">
              <img 
                src={project.thumbnail} 
                alt={project.title}
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
              />
            </div>
            <div className="text-center space-y-2">
              <span className="text-[9px] uppercase tracking-[0.3em] text-gray-300 font-bold">{project.category}</span>
              <h3 className="text-sm font-light tracking-[0.2em] uppercase">{project.title}</h3>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">{project.client}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Artwork Detail (Modal) - Stark and Clinical */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col cinematic-reveal overflow-y-auto">
          <button 
            onClick={() => setSelectedProject(null)}
            className="fixed top-10 right-10 z-[110] p-6 text-black hover:scale-110 transition-transform flex items-center space-x-4 group"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] opacity-0 group-hover:opacity-100 transition-opacity">Close</span>
            <X size={24} strokeWidth={1} />
          </button>
          
          <div className="flex-grow flex flex-col items-center py-40 px-10">
            <div className="w-full max-w-6xl aspect-video bg-black mb-32 shadow-2xl">
              <iframe 
                src={selectedProject.videoUrl} 
                className="w-full h-full"
                allow="autoplay; fullscreen"
                title={selectedProject.title}
              ></iframe>
            </div>
            
            <div className="max-w-3xl w-full grid grid-cols-1 md:grid-cols-3 gap-20 text-left">
              <div className="col-span-1 space-y-12">
                 <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-widest text-gray-300 font-bold">Category</p>
                    <p className="text-xs uppercase tracking-widest font-light">{selectedProject.category}</p>
                 </div>
                 <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-widest text-gray-300 font-bold">Client</p>
                    <p className="text-xs uppercase tracking-widest font-light">{selectedProject.client}</p>
                 </div>
                 <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-widest text-gray-300 font-bold">Year</p>
                    <p className="text-xs uppercase tracking-widest font-light">2024</p>
                 </div>
              </div>
              
              <div className="col-span-1 md:col-span-2 space-y-8">
                <h2 className="text-4xl font-extralight tracking-tight uppercase leading-tight">{selectedProject.title}</h2>
                <div className="h-px w-20 bg-black/10"></div>
                <p className="text-sm text-gray-500 leading-9 tracking-wide font-light">
                  {selectedProject.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
