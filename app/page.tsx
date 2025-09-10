import { Orbitron } from 'next/font/google';
import Image from 'next/image';

const orbitron = Orbitron({subsets: ['latin']});

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <div className="w-68 h-68 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden relative -mb-16">
                <Image alt={'my pfp'} fill src={"/pfp.JPG"} className="object-cover object-top opacity-75"/>
            </div>
            <p className={`text-[#FA0665] flex text-2xl md:text-6xl lg:text-8xl z-10 ${orbitron.className}`}>
                Magalie Robin Kalash
            </p>
        </div>
    );
}
