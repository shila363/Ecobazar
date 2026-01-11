// import React from 'react';
// import { Link } from 'react-router-dom'; // যদি Next.js হয় তবে 'next/link' ব্যবহার করুন
// import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from 'react-icons/fa';

// const Error = () => {
//   return (
//     <div className="min-h-screen flex flex-col font-sans">
      
//       {/* 1. Breadcrumb Section */}
//       <div 
//         className="w-full h-32 bg-cover bg-center flex items-center px-6 md:px-20 relative"
//         style={{ 
//           backgroundImage: "linear-gradient (rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000')" 
//         }}
//       >
//         <div className="flex items-center gap-2 text-sm">
//           <Link to="/" className="text-gray-300 hover:text-white flex items-center gap-1">
//             🏠
//           </Link>
//           <span className="text-gray-400">/</span>
//           <span className="text-[#00b207]">404 Error Page</span>
//         </div>
//       </div>

//       {/* 2. Main Content Section */}
//       <main className="flex-grow flex flex-col items-center justify-center py-20 px-4 text-center">
//         {/* Error Illustration */}
//         <div className="relative mb-8">
//           <img 
//             src="Error.png" 
//             alt="404 Illustration" 
//             className="w-full max-w-md mx-auto"
//           />
//         </div>

//         {/* Text Content */}
//         <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
//           Oops! page not found
//         </h1>
//         <p className="text-gray-500 max-w-lg mx-auto mb-8 text-sm md:text-base">
//           Ut consequat ac tortor eu vehicula. Aenean accumsan purus eros. 
//           Maecenas sagittis tortor at metus mollis
//         </p>

//         {/* Back to Home Button */}
//         <Link 
//           to="/" 
//           className="bg-[#00b207] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#009406] transition-all duration-300"
//         >
//           Back to Home
//         </Link>
//       </main>

      
//     </div>
//   );
// };

// export default Error;







import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from 'react-icons/fa';

const Error = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      
      {/* 1. Breadcrumb Section */}
      <div 
        className="w-full h-24 bg-gray-800 bg-cover bg-center flex items-center px-10 border-b border-gray-100"
        style={{ 
          // এখানে স্পেস সরিয়ে দেওয়া হয়েছে
          backgroundImage: " url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000')" 
        }}
      >
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="text-gray-300 hover:text-white flex items-center gap-1">
            🏠 Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-[#00b207]">404 Error Page</span>
        </div>
      </div>

      {/* 2. Main Content Section */}
      <main className="flex-grow flex flex-col items-center justify-center py-20 px-4 text-center">
        {/* Error Illustration */}
        <div className="relative mb-8">
          {/* যদি ইমেজ না দেখায় তবে placeholder ইমেজ ব্যবহার করে দেখতে পারেন */}
          <img 
            src="images/Error.png" 
            alt="404 Illustration" 
            className="w-full max-w-md mx-auto"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=404+Image'; }} 
          />
        </div>

        {/* Text Content */}
        <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
          Oops! page not found
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto mb-8 text-sm md:text-base">
          Ut consequat ac tortor eu vehicula. Aenean accumsan purus eros. 
          Maecenas sagittis tortor at metus mollis
        </p>

        {/* Back to Home Button */}
        <Link 
          to="/" 
          className="bg-[#00b207] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#009406] transition-all duration-300"
        >
          Back to Home
        </Link>
      </main>
      
    </div>
  );
};

export default Error;