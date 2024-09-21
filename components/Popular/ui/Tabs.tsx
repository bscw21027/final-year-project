import React from 'react';

type TabsProps = {
    tabs: string[];
    activeTab: string;
    setActiveTab: (tab: string) => void;
};

const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, setActiveTab }) => {
    return (
        <div className="flex flex-row space-x-2">
            {tabs.map((tab, index) => (
                <div
                    key={index}
                    className={`px-4 py-1.5 rounded-full border-2 cursor-pointer ${activeTab === tab ? 'bg-primary text-white border-primary' : 'border-primary'}`}
                    onClick={() => setActiveTab(tab)}
                >
                    <div><span className="text-md font-semibold">{tab}</span></div>
                </div>
            ))}
        </div>
    );
};

export default Tabs;