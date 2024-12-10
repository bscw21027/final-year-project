'use client';

import React from 'react';
import Searchbar from './ui/Searchbar';
import IconList from './ui/IconList';
import Image from 'next/image';

export default function Navbar() {
    return (
        <nav className="flex flex-row justify-between items-center space-x-4 mb-2">
            <Image src="/logo-white.svg" alt="NexSell" width={135} height={135} />
            <Searchbar />
            <IconList />
        </nav>
    );
}