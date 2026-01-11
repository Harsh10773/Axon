import React from 'react';
import { Home, Hash, Settings, Plus, LayoutGrid, Terminal, Shield } from 'lucide-react';
import useChatStore from '../store/chatStore';

const NavIcon = ({ icon: Icon, active = false, onClick, color = "bg-[#313338]" }) => (
    <div
        className="relative group cursor-pointer flex items-center justify-center w-12 h-12 mb-2"
        onClick={onClick}
    >
        <div className={`absolute left-0 w-1 bg-white rounded-r-md transition-all duration-200 ${active ? 'h-8' : 'h-2 group-hover:h-5 opacity-0 group-hover:opacity-100'}`} />
        <div className={`w-12 h-12 flex items-center justify-center rounded-[24px] group-hover:rounded-[16px] transition-all duration-200 ${active ? 'bg-brand-bubble-user text-white' : `${color} text-slate-300 group-hover:bg-brand-bubble-user group-hover:text-white`}`}>
            <Icon size={24} />
        </div>
    </div>
);

const NavigationRail = () => {
    const { activeWorkspace, setActiveWorkspace } = useChatStore();

    return (
        <aside className="w-[72px] bg-brand-nav flex flex-col items-center py-3 flex-none">
            <div className="mb-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg transform rotate-45 mb-2 hover:rotate-0 transition-transform duration-300">
                    <div className="transform -rotate-45 hover:rotate-0 transition-transform flex items-center justify-center text-brand-bubble-user font-black text-xl">A</div>
                </div>
            </div>

            <div className="w-8 h-[2px] bg-[#35363C] rounded-full mb-3" />

            <NavIcon
                icon={Terminal}
                active={activeWorkspace === 'axon'}
                onClick={() => setActiveWorkspace('axon')}
            />
            <NavIcon
                icon={Shield}
                active={activeWorkspace === 'community'}
                color="bg-[#313338]"
                onClick={() => setActiveWorkspace('community')}
            />

            <div className="mt-auto flex flex-col gap-2">
                <NavIcon icon={Plus} color="bg-[#313338]" />
                <NavIcon icon={Settings} color="bg-[#313338]" />
            </div>
        </aside>
    );
};

export default NavigationRail;
