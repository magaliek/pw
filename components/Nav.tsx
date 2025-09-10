"use client";

import Link from "next/link";
import {useState} from "react";
import {Bars3Icon, XMarkIcon} from '@heroicons/react/24/outline';
import { Orbitron } from 'next/font/google';

const orbitron = Orbitron({subsets: ['latin']});


export default function Nav() {
    const [open, setOpen] = useState<boolean>(false);

    return (
        <nav className="flex flex-row overflow-hidden">
            <div className="flex flex-row-reverse">
                <button className="cursor-pointer fixed top-2 right-5 z-50" type="button" aria-label="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
                    {open ? <XMarkIcon className="text-[#B31E49] w-6 h-6 md:w-8 md:h-8 lg:w-12 lg:h-12"/> : <Bars3Icon className="text-[#B31E49] w-6 h-6 md:w-8 md:h-8 lg:w-12 lg:h-12"/>}
                </button>

                {/*menu*/}
                <div className="flex justify-center items-center w-screen h-16 px-8 md:px-18 lg:px-28">
                    <ul className="flex flex-row items-center justify-between w-full">
                        <li className={`transition-all duration-500 ease-in-out text-[#B31E49] text-xs lg:text-[1rem] ${orbitron.className} ${open ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-[100vw] opacity-0 pointer-events-none'}`} style={{transitionDelay: open ? "900ms" : "0ms"}}>
                            <Link href="/contact" aria-label="contact">Contact</Link>
                        </li>
                        <li  className={`transition-all duration-500 text-[#B31E49] text-xs lg:text-[1rem] ${orbitron.className} ${open ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-[100vw] opacity-0 pointer-events-none'}`} style={{transitionDelay: open ? "600ms" : "300ms"}}>
                            <Link href="/work" aria-label="work">Work</Link>
                        </li>
                        <li className={`transition-all duration-500 text-[#B31E49] text-xs lg:text-[1rem] ${orbitron.className} ${open ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-[100vw] opacity-0 pointer-events-none'}`} style={{transitionDelay: open ? "300ms" : "600ms"}}>
                            <Link href="/about me" aria-label="about me">About me</Link>
                        </li>
                        <li className={`transition-all duration-500 text-[#B31E49] text-xs lg:text-[1rem] ${orbitron.className} ${open ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-[100vw] opacity-0 pointer-events-none'}`} style={{transitionDelay: open ? '0ms': '900ms'}}>
                            <Link href="/" aria-label="home">Home</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}