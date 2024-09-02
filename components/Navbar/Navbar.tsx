'use client';

import React from 'react';
import Searchbar from './ui/Searchbar';
import IconList from './ui/IconList';

export default function Navbar() {
    return (
        <nav className="flex flex-row justify-between items-center space-x-8">
            <div className="text-2xl font-bold">ACME</div>
            <Searchbar />
            <IconList />
        </nav>
    );
}