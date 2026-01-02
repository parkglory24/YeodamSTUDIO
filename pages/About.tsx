
import React from 'react';
import { SiteSettings } from '../types';

interface AboutProps {
  settings: SiteSettings;
}

const About: React.FC<AboutProps> = ({ settings }) => {
  return (
    <div className="cinematic-reveal bg-white pb-60">
      {/* Gallery Wall Image */}
      <div className="w-full h-[60vh] px-10 py-10">
        <div className="w-full h-full overflow-hidden white-cube-border">
          <img 
            src="https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2574&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale opacity-40" 
            alt="Minimalist Gallery Wall"
          />
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-40 items-start mt-20">
        <div className="space-y-20">
          <div className="space-y-4">
            <h2 className="text-[10px] uppercase tracking-[0.8em] text-gray-300 font-light">Artist Statement</h2>
            <p className="text-4xl md:text-6xl font-extralight tracking-tighter leading-tight uppercase">
              프레임 속의 <br />침묵을 빚다.
            </p>
          </div>
          <div className="space-y-12 text-base text-gray-500 leading-10 tracking-wide font-light">
            <p>{settings.philosophy}</p>
            <p>
              여담스튜디오의 미학은 '비워냄'에서 시작됩니다. <br />
              정보의 과잉보다는 정적 속의 떨림을, <br />
              화려한 기술보다는 빛과 선의 본질을 기록합니다.
            </p>
          </div>
        </div>

        <div className="space-y-24 border-l border-gray-50 pl-20">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-gray-300 mb-10 font-bold">Approach 01</h3>
            <h4 className="text-xl font-light uppercase tracking-widest mb-6">Minimalism</h4>
            <p className="text-xs text-gray-400 leading-8 tracking-widest font-light uppercase">불필요한 요소를 걷어내고, 이야기의 핵심만을 남깁니다.</p>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-gray-300 mb-10 font-bold">Approach 02</h3>
            <h4 className="text-xl font-light uppercase tracking-widest mb-6">Light & Line</h4>
            <p className="text-xs text-gray-400 leading-8 tracking-widest font-light uppercase">자연광과 건축적인 선의 조화를 통해 기하학적 미학을 구현합니다.</p>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-gray-300 mb-10 font-bold">Approach 03</h3>
            <h4 className="text-xl font-light uppercase tracking-widest mb-6">Resonance</h4>
            <p className="text-xs text-gray-400 leading-8 tracking-widest font-light uppercase">영상 이후에 남는 긴 여운, 그 '여담'을 디자인합니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
