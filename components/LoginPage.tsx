import React, { useState } from 'react';

const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto my-6 bg-white rounded shadow-lg overflow-hidden flex flex-col md:flex-row min-h-[500px]">
      
      {/* Left Column - Image & Text */}
      <div className="w-full md:w-1/2 relative bg-green-800 hidden md:block">
        <div className="absolute inset-0 z-0">
            {/* Menggunakan gambar gedung/arsitektur dengan overlay hijau */}
            <img 
                src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Building Background" 
                className="w-full h-full object-cover opacity-60 mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-[#004d26] opacity-40 mix-blend-multiply"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h1 className="text-white text-6xl font-normal tracking-wide drop-shadow-md pb-2" style={{ fontFamily: 'sans-serif' }}>LOGIN</h1>
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col items-center justify-center bg-white">
        
        {/* Logo Section */}
        <div className="text-center mb-8">
            <div className="relative inline-block">
                <img 
                    src="https://693459657db3280e57555381.imgix.net/WhatsApp Image 2025-12-11 at 10.34.08_646b0a91-Photoroom.png" 
                    alt="Buku Nikah Logo" 
                    className="h-32 mx-auto drop-shadow-md mb-2"
                />
            </div>
            <div className="font-bold text-4xl tracking-tight text-[#fcee21]" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.2)', WebkitTextStroke: '1px #d4af37' }}>
                SIMKAH
            </div>
            <div className="text-[#004d26] text-[10px] font-bold tracking-widest mt-1">
                SISTEM INFORMASI MANAJEMEN NIKAH
            </div>
        </div>

        {/* Login Form */}
        <div className="w-full max-w-xs space-y-4">
            
            {/* Username Input */}
            <div className="flex shadow-sm rounded border border-gray-300 bg-white overflow-hidden group focus-within:border-green-500 focus-within:ring-1 focus-within:ring-green-500">
                <div className="bg-[#eeeeee] px-3 py-2 flex items-center border-r border-gray-300 text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                </div>
                <input 
                    type="text" 
                    placeholder="username or email" 
                    className="w-full px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none placeholder-gray-400"
                />
            </div>

            {/* Password Input */}
            <div className="flex shadow-sm rounded border border-gray-300 bg-white overflow-hidden group focus-within:border-green-500 focus-within:ring-1 focus-within:ring-green-500">
                <div className="bg-[#eeeeee] px-3 py-2 flex items-center border-r border-gray-300 text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                </div>
                <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="password" 
                    className="w-full px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none placeholder-gray-400"
                />
                <button 
                    onClick={() => setShowPassword(!showPassword)}
                    className="bg-white px-3 py-2 flex items-center border-l border-gray-200 text-[#428bca] hover:text-[#2a6496] focus:outline-none"
                    type="button"
                >
                    {showPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4">
                <label className="flex items-center space-x-2 cursor-pointer select-none">
                    <input type="checkbox" className="form-checkbox h-4 w-4 text-green-600 rounded border-gray-300 focus:ring-green-500" />
                    <span className="text-sm text-gray-600 font-normal">Remember Me</span>
                </label>
                
                <button className="bg-[#5cb85c] hover:bg-[#449d44] text-white font-normal py-2 px-6 rounded shadow-sm text-sm transition duration-200">
                    Login
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;