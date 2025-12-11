import React from 'react';
import { MARQUEE_TEXT } from '../constants';

interface HeaderProps {
  onLoginClick?: () => void;
  onHomeClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick, onHomeClick }) => {
  return (
    <div className="w-full flex flex-col shadow-md overflow-hidden">
      {/* Top Green Bar with Marquee */}
      <div className="bg-[#004d26] text-white text-xs py-1 px-4 font-bold uppercase overflow-hidden relative z-20">
        <div className="marquee-container">
          <div className="marquee-content">
            {MARQUEE_TEXT}
          </div>
        </div>
      </div>

      {/* Main Banner Area */}
      <div className="relative h-32 md:h-40 bg-gray-100 w-full overflow-hidden cursor-pointer" onClick={onHomeClick}>
        
        {/* Green Background Shape (Left Side) */}
        {/* Adjusted width to be wider on mobile (w-[65%]) so text stays on green, smaller on desktop (w-[45%]) */}
        <div 
            className="absolute top-0 left-0 h-full bg-[#2da15f] z-0 transition-all duration-300 w-[65%] md:w-[45%]"
            style={{ 
                borderBottomRightRadius: '100% 100%',
                boxShadow: '4px 0 10px rgba(0,0,0,0.1)' 
            }}
        ></div>

        {/* Banner Content */}
        <div className="container mx-auto px-2 md:px-4 h-full relative z-10 flex justify-between items-center">
            
            {/* Left Content: Books & Text */}
            <div className="flex flex-col items-center justify-center md:items-start w-[50%] md:w-auto pt-1 z-10 md:pl-0">
                 <img 
                    src="https://693459657db3280e57555381.imgix.net/WhatsApp Image 2025-12-11 at 10.34.08_646b0a91-Photoroom.png" 
                    alt="Buku Nikah" 
                    className="h-20 md:h-32 object-contain drop-shadow-lg transform hover:scale-105 transition-transform"
                />
                <h1 className="text-[#fcee21] text-lg md:text-3xl font-extrabold tracking-wide mt-[-2px] md:pl-4" style={{ textShadow: '2px 2px 2px rgba(0,0,0,0.4)', fontFamily: 'sans-serif' }}>
                    SIMKAH
                </h1>
            </div>

            {/* Center Content (Spacer) */}
            <div className="hidden lg:block text-center opacity-0 w-0">
            </div>

            {/* Right Content: Logo */}
            {/* Changed justify-center to justify-end and removed margins to push to corner */}
            <div className="flex items-center justify-end w-[40%] md:w-auto z-10 md:pr-0">
                 <img 
                    src="https://693459657db3280e57555381.imgix.net/ikhlas-beramal-logopng-32924.png" 
                    alt="Logo Kementerian Agama RI" 
                    className="h-20 md:h-32 object-contain drop-shadow-md"
                />
            </div>
        </div>
      </div>

      {/* Breadcrumb / Title Bar */}
      <div className="bg-white border-b border-gray-300 py-3 px-4 md:px-8 flex justify-between items-center relative z-20">
        <h2 className="text-sm md:text-xl text-gray-800 font-medium truncate">Info Pendaftaran Nikah</h2>
        <button 
            onClick={onLoginClick}
            className="flex items-center text-[#428bca] hover:underline text-xs md:text-sm font-bold whitespace-nowrap ml-2 focus:outline-none"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            LOGIN
        </button>
      </div>
    </div>
  );
};

export default Header;