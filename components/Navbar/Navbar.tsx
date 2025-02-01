'use client';

import React from 'react';
import Searchbar from './ui/Searchbar';
import IconList from './ui/IconList';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="flex flex-row justify-between items-center space-x-4 mb-2">
            <Link href="/">
                <Image src="/logo-white.svg" alt="NexSell" width={200} height={200} />
            </Link>
            <Searchbar />
            <IconList />
        </nav>
    );
}