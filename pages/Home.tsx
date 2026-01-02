
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

interface HomeProps {
  projects: Project[];
}

const Home: React.FC<HomeProps> = ({ projects }) => {
  const featured = projects.filter(p => p.featured).slice(0, 3);

  return (
    <div className="cinematic-reveal bg-white">
      {/* Gallery Entrance (Hero) */}
      <section className="h-[95vh] flex flex-col items-center justify-center px-10 border-b border-gray-50">
        <div className="max-w-4xl text-center space-y-16">
          <div className="space-y-4">
             <span className="text-[10px] tracking-[0.6em] text-gray-400 uppercase font-light">Visual Production</span>
             <h1 className="text-6xl md:text-[10rem] font-extralight tracking-tighter leading-none lowercase">
                yeodam <span className="text-outline">studio</span>
             </h1>
          </div>
          
          <div className="h-40 w-[1px] bg-black/10 mx-auto"></div>

          <p className="text-sm md:text-base font-light tracking-widest text-gray-400 uppercase max-w-lg mx-auto leading-loose">
            우리는 프레임 너머의 침묵과 <br />
            그 사이를 채우는 여담을 기록합니다.
          </p>

          <Link 
            to="/portfolio" 
            className="inline-block mt-10 group"
          >
            <span className="text-[10px] uppercase tracking-[0.6em] border-b border-black/10 pb-2 group-hover:border-black transition-all duration-700">
              Enter Exhibition
            </span>
          </Link>
        </div>
      </section>

      {/* Curated Pieces (Featured) */}
      <section className="py-60 px-10 max-w-[1800px] mx-auto">
        <div className="mb-40 text-center">
           <h2 className="text-[11px] uppercase tracking-[0.8em] text-gray-300 font-light mb-4">Curated Collection</h2>
           <h3 className="text-3xl font-light tracking-widest uppercase">엄선된 기록들</h3>
        </div>

        <div className="space-y-80">
          {featured.map((project, idx) => (
            <div 
              key={project.id} 
              className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-20 md:gap-40`}
            >
              <Link to="/portfolio" className="w-full md:w-3/5 group overflow-hidden white-cube-border">
                <div className="aspect-[16/10] overflow-hidden bg-gray-50">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[2s] cubic-bezier(0.16, 1, 0.3, 1)"
                  />
                </div>
              </Link>
              
              <div className="w-full md:w-2/5 space-y-10">
                <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-[0.4em] text-gray-300 font-bold">{project.category}</span>
                  <h4 className="text-2xl font-light tracking-widest uppercase">{project.title}</h4>
                </div>
                <p className="text-xs text-gray-400 leading-8 tracking-wider font-light uppercase">
                  Client: {project.client} <br />
                  Year: 2024
                </p>
                <Link to="/portfolio" className="inline-block text-[9px] uppercase tracking-[0.5em] font-medium border-b border-black pb-1 hover:text-gray-400 hover:border-gray-200 transition-all">
                  View Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statement Section */}
      <section className="bg-gray-50/50 py-60 px-10 text-center">
        <div className="max-w-2xl mx-auto space-y-20">
          <div className="h-px w-20 bg-black/10 mx-auto"></div>
          <p className="text-2xl md:text-3xl font-extralight leading-[1.8] text-gray-800">
            "가장 조용한 순간이 <br />가장 큰 울림을 줍니다."
          </p>
          <div className="h-px w-20 bg-black/10 mx-auto"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
