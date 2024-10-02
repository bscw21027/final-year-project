import React, { useState } from 'react';
import Details from './Details';
import Reviews from './Reviews';

const Tabs: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Details');

    const renderContent = () => {
        switch (activeTab) {
            case 'Details':
                return <Details />;
            case 'Reviews':
                return <Reviews />;
            default:
                return null;
        }
    };

    return (
        <div>
            <div className="flex space-x-4 border-b">
                {['Details', 'Reviews'].map((tab) => (
                    <button
                        key={tab}
                        className={`py-2 px-4 font-semibold ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="mt-4">
                {renderContent()}
            </div>
        </div>
    );
};

export default Tabs;