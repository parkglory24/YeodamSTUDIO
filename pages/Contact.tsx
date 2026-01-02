
import React from 'react';
import { SiteSettings } from '../types';

interface ContactProps {
  settings: SiteSettings;
}

const Contact: React.FC<ContactProps> = ({ settings }) => {
  return (
    <div className="cinematic-reveal py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-32">
        <div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-12">Contact</h1>
          <p className="text-xl text-gray-400 leading-relaxed mb-20 max-w-sm">
            함께 새로운 이야기를 시작할 준비가 되셨나요? 프로젝트 문의는 아래 폼 또는 이메일을 이용해주세요.
          </p>
          
          <div className="space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-2">Office</p>
              <p className="text-lg font-medium">서울시 강남구 논현동 123-4, 3층</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-2">Inquiries</p>
              <p className="text-lg font-medium underline underline-offset-8">{settings.email}</p>
              <p className="text-lg font-medium mt-2">{settings.phone}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-2">Social</p>
              <div className="flex space-x-8 text-sm uppercase tracking-widest font-bold">
                <a href={settings.instagram} target="_blank" className="hover:text-gray-400">Instagram</a>
                <a href={settings.vimeo} target="_blank" className="hover:text-gray-400">Vimeo</a>
                <a href={settings.youtube} target="_blank" className="hover:text-gray-400">Youtube</a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-12 md:p-20">
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Your Name</label>
              <input type="text" className="w-full bg-transparent border-b border-black py-4 outline-none focus:border-gray-300 transition-colors" placeholder="성함 또는 기업명" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Email Address</label>
              <input type="email" className="w-full bg-transparent border-b border-black py-4 outline-none focus:border-gray-300 transition-colors" placeholder="연락받으실 이메일" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Project Type</label>
              <select className="w-full bg-transparent border-b border-black py-4 outline-none appearance-none">
                <option>Commercial</option>
                <option>Music Video</option>
                <option>Documentary</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Message</label>
              <textarea className="w-full bg-transparent border-b border-black py-4 outline-none min-h-[150px] resize-none focus:border-gray-300 transition-colors" placeholder="프로젝트에 대한 간략한 설명을 남겨주세요"></textarea>
            </div>
            <button className="w-full bg-black text-white py-6 uppercase tracking-[0.5em] font-bold hover:bg-gray-800 transition-colors mt-8">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
