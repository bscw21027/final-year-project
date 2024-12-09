import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaCcVisa, FaCcMastercard, FaCcPaypal } from 'react-icons/fa';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-8 px-6">
            <div className="container mx-auto flex flex-col md:flex-row justify-between space-y-8 md:space-y-0">
                {/* About Us */}
                <div className="flex-1 me-24">
                    <Image src="/logo-footer.svg" alt="NexSell" width={170} height={140} className='mb-3' />
                    <p className="text-sm">
                        We are a leading e-commerce store providing a wide range of products at competitive prices. Our mission is to deliver the best online shopping experience.
                    </p>
                </div>

                {/* Customer Service */}
                <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
                    <ul className="text-sm space-y-2">
                        <li><a href="/contact" className="hover:underline">Contact Us</a></li>
                        <li><a href="/faqs" className="hover:underline">FAQs</a></li>
                        <li><a href="/returns" className="hover:underline">Returns</a></li>
                        <li><a href="/shipping" className="hover:underline">Shipping Info</a></li>
                    </ul>
                </div>

                {/* Quick Links */}
                <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                    <ul className="text-sm space-y-2">
                        <li><a href="/shop" className="hover:underline">Shop</a></li>
                        <li><a href="/about" className="hover:underline">About Us</a></li>
                        <li><a href="/blog" className="hover:underline">Blog</a></li>
                        <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Payment Options and Follow Us */}
                <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-4">Payment Options</h3>
                    <div className="flex space-x-4 mb-4">
                        <FaCcVisa size={32} />
                        <FaCcMastercard size={32} />
                        <FaCcPaypal size={32} />
                        <Image src="/icons/easypaisa.svg" alt="Easypaisa" width={32} height={32} />
                    </div>
                    <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                            <FaFacebook size={24} />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                            <FaTwitter size={24} />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <FaInstagram size={24} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="text-center text-sm text-gray-400 mt-8">
                &copy; {new Date().getFullYear()} E-commerce Store. All rights reserved.
            </div>
        </footer>
    );
}
