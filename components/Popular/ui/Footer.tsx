import React from 'react';
import { MoveRight } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <div className='mt-10 flex flex-row items-center justify-between'>
            <div className='text-gray-500 flex flex-col text-lg leading-tight'>
                <div><span>1604 trending products</span></div>
                <div><span>in 6 categories</span></div>
            </div>
            <div>
                <button className='bg-primary text-white px-20 py-3 rounded-full flex items-center group'>
                    See All 
                    <MoveRight className='ml-2 transition-transform duration-300 transform group-hover:translate-x-1' />
                </button>
            </div>
        </div>
    );
};

export default Footer;