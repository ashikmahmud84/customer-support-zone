import React from 'react';

const Navbar = () => {
    return (
        <div className="navbar border-b-2 border-gray-200">
            <div className='flex flex-col md:flex-row justify-between items-center w-full container mx-auto'>
                <div>
                    <h2 className='font-bold text-2xl'>CS — Ticket System</h2>
                </div>
                <div className="flex flex-col md:flex-row gap-8">
                    <button>Home</button>
                    <button>FAQ</button>
                    <button>Changelog</button>
                    <button>Blog</button>
                    <button>Download</button>
                    <button>Contact</button>
                    <button className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
                        <span>+</span>
                        New Ticket</button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;