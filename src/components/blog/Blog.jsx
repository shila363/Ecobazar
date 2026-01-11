// import React from 'react';
// import { FaCalendarAlt, FaUser, FaComments, FaArrowRight, FaSearch, FaTag, FaFilter } from 'react-icons/fa';

// const Blog = () => {
//   // ব্লগ ডেটা
//   const blogData = [
//     {
//       id: 1,
//       date: "18",
//       month: "NOV",
//       category: "Food",
//       admin: "Admin",
//       comments: 65,
//       title: "Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.",
//       image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop"
//     },
//     {
//       id: 2,
//       date: "18",
//       month: "NOV",
//       category: "Food",
//       admin: "Admin",
//       comments: 65,
//       title: "Eget neque accumsan venenatis. Nunc fermentum.",
//       image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=1000&auto=format&fit=crop"
//     },
//     {
//       id: 3,
//       date: "18",
//       month: "NOV",
//       category: "Food",
//       admin: "Admin",
//       comments: 65,
//       title: "Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.",
//       image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=1000&auto=format&fit=crop"
//     },
//     {
//       id: 4,
//       date: "18",
//       month: "NOV",
//       category: "Food",
//       admin: "Admin",
//       comments: 65,
//       title: "Eget neque accumsan venenatis. Nunc fermentum.",
//       image: "https://images.unsplash.com/photo-1523472553351-36f88e13ec04?q=80&w=1000&auto=format&fit=crop"
//     }
//   ];

//   // গ্যালারি ডেটা (ফলের নাম ও ছবি)
//   const galleryImages = [
//     { name: "Apple", url: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&h=200&fit=crop" },
//     { name: "Banana", url: "https://images.unsplash.com/photo-1571771894821-ad9b5886479c?w=200&h=200&fit=crop" },
//     { name: "Orange", url: "https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop" },
//     { name: "Grapes", url: "https://images.unsplash.com/photo-1537640538966-79f369b41e8f?w=200&h=200&fit=crop" },
//     { name: "Strawberry", url: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200&h=200&fit=crop" },
//     { name: "Mango", url: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=200&h=200&fit=crop" },
//     { name: "Cherry", url: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=200&h=200&fit=crop" },
//     { name: "Watermelon", url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&h=200&fit=crop" },
//   ];

//   const categories = [
//     { name: "Fresh Fruit", count: 134 },
//     { name: "Vegetables", count: 150 },
//     { name: "Cooking", count: 54 },
//     { name: "Snacks", count: 47 },
//     { name: "Beverages", count: 43 },
//     { name: "Beauty & Health", count: 38 },
//     { name: "Bread & Bakery", count: 15 },
//   ];

//   return (
//     <div className="bg-white min-h-screen">
//       {/* Breadcrumb Section */}
//       <div 
//         className="w-full h-24 bg-gray-800 bg-cover bg-center flex items-center px-10 border-b border-gray-100" 
//         style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000.png')" }}
//       >
//          <p className="text-white/70 text-sm flex items-center gap-2">
//             🏠 Home <span className="text-gray-500">{'>'}</span> <span className="text-[#00b207]">Blog</span>
//          </p>
//       </div>

//       <div className="container mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8">
        
//         {/* Sidebar - Left Side */}
//         <aside className="w-full lg:w-1/4 space-y-8">
//           <div className="space-y-4">
//              <button className="bg-[#00b207] text-white px-6 py-2 rounded-full flex items-center gap-2 font-bold shadow-md hover:bg-[#009406] transition-all">
//                 Filter <FaFilter size={14} />
//              </button>
//              <div className="relative">
//                 <input 
//                   type="text" 
//                   placeholder="Search..." 
//                   className="w-full p-3 pl-10 border border-gray-200 rounded-lg focus:outline-[#00b207] text-sm"
//                 />
//                 <FaSearch className="absolute left-3 top-4 text-gray-400" />
//              </div>
//           </div>

//           <div>
//             <h3 className="text-lg font-bold mb-4 text-[#1A1A1A]">Top Categories</h3>
//             <ul className="space-y-3">
//               {categories.map((cat, index) => (
//                 <li key={index} className="flex justify-between text-sm text-[#4D4D4D] hover:text-[#00b207] cursor-pointer group">
//                   <span className="group-hover:font-medium">{cat.name}</span>
//                   <span className="text-gray-400">({cat.count})</span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-bold mb-4 text-[#1A1A1A]">Popular Tag</h3>
//             <div className="flex flex-wrap gap-2">
//               {["Healthy", "Low fat", "Vegetarian", "Bread", "Kid foods", "Vitamins", "Snacks", "Tiffin", "Meat"].map((tag, index) => (
//                 <span key={index} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-[13px] text-[#4D4D4D] hover:bg-[#00b207] hover:text-white cursor-pointer transition-all">
//                   {tag}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Our Gallery Section - Updated */}
//           <div>
//              <h3 className="text-lg font-bold mb-4 text-[#1A1A1A]">Our Gallery</h3>
//              <div className="grid grid-cols-4 gap-2">
//                 {galleryImages.map((item, index) => (
//                   <div key={index} className="group relative h-16 bg-gray-100 rounded-lg overflow-hidden cursor-pointer shadow-sm">
//                      <img 
//                         src={item.url} 
//                         alt={item.name} 
//                         className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500" 
//                      />
//                      {/* Hover Overlay showing name */}
//                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
//                         <span className="text-[9px] text-white font-bold text-center px-1 uppercase tracking-tighter">
//                           {item.name}
//                         </span>
//                      </div>
//                   </div>
//                 ))}
//              </div>
//           </div>
//         </aside>

//         {/* Content Area - Right Side */}
//         <main className="w-full lg:w-3/4">
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
//              <div className="flex items-center gap-2 text-sm text-gray-500">
//                 Sort by: 
//                 <select className="border border-gray-200 rounded p-1 text-gray-800 font-medium focus:outline-none bg-white">
//                   <option>Latest</option>
//                   <option>Oldest</option>
//                 </select>
//              </div>
//              <p className="text-sm font-bold text-[#1A1A1A]">52 <span className="text-gray-400 font-normal">Results Found</span></p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {blogData.map((blog) => (
//               <div key={blog.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-shadow duration-300">
//                 <div className="relative h-60 bg-gray-100 overflow-hidden">
//                   <img src={blog.image} alt="blog" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
//                   <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-2 rounded text-center min-w-[50px] shadow-lg">
//                     <span className="block font-bold text-[#1A1A1A] text-lg leading-none">{blog.date}</span>
//                     <span className="text-[10px] text-gray-500 font-bold uppercase">{blog.month}</span>
//                   </div>
//                 </div>

//                 <div className="p-6">
//                   <div className="flex flex-wrap gap-4 text-[12px] text-gray-500 mb-3">
//                     <span className="flex items-center gap-1"><FaTag className="text-[#00b207]" /> {blog.category}</span>
//                     <span className="flex items-center gap-1"><FaUser className="text-[#00b207]" /> By {blog.admin}</span>
//                     <span className="flex items-center gap-1"><FaComments className="text-[#00b207]" /> {blog.comments} Comments</span>
//                   </div>
//                   <h2 className="text-md font-bold text-[#1A1A1A] mb-4 group-hover:text-[#00b207] transition-colors leading-relaxed">
//                     {blog.title}
//                   </h2>
//                   <button className="text-[#00b207] text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
//                     Read More <FaArrowRight size={14} />
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Blog;




import React from 'react';
import { FaUser, FaComments, FaArrowRight, FaSearch, FaTag, FaFilter } from 'react-icons/fa';

const Blog = () => {
  // ১. আপনার সব ফলের ডেটা এখানে বসান (নাম এবং ছবির লিঙ্ক)
  const galleryImages = [
    { name: "Green Apple", url: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=200&h=200&fit=crop" },
    { name: "Fresh Banana", url: "https://images.unsplash.com/photo-1582281298055-e25b8d26c3c7?w=200&h=200&fit=crop" },
    { name: "Organic Orange", url: "https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop" },
    { name: "Red Grapes", url:  "https://images.unsplash.com/photo-1622467827415-6b86d4b6e25f?w=200&h=200&fit=crop"  },
    { name: "Strawberry", url: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200&h=200&fit=crop" },
    { name: "Sweet Mango", url: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=200&h=200&fit=crop" },
    { name: "Cherry", url: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=200&h=200&fit=crop" },
    { name: "Watermelon", url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&h=200&fit=crop" },
    // আপনি চাইলে নিচে আরও ফল যোগ করতে পারেন...
  ];

  const blogData = [
    {
      id: 1,
      date: "18",
      month: "NOV",
      category: "Food",
      admin: "Admin",
      comments: 65,
      title: "Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 2,
      date: "18",
      month: "NOV",
      category: "Food",
      admin: "Admin",
      comments: 65,
      title: "Eget neque accumsan venenatis. Nunc fermentum.",
      image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  const categories = [
    { name: "Fresh Fruit", count: 134 },
    { name: "Vegetables", count: 150 },
    { name: "Cooking", count: 54 },
    { name: "Snacks", count: 47 },
  ];

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Breadcrumb */}
      <div 
        className="w-full h-24 bg-gray-800 bg-cover bg-center flex items-center px-10 border-b border-gray-100" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000')" }}
      >
         <p className="text-white/70 text-sm flex items-center gap-2">
            🏠 Home <span className="text-gray-500">{'>'}</span> <span className="text-[#00b207]">Blog</span>
         </p>
      </div>

      <div className="container mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar */}
        <aside className="w-full lg:w-1/4 space-y-8">
          {/* Search & Filter */}
          <div className="space-y-4">
             <button className="bg-[#00b207] text-white px-6 py-2 rounded-full flex items-center gap-2 font-bold shadow-md hover:bg-[#009406] transition-all">
                Filter <FaFilter size={14} />
             </button>
             <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="w-full p-3 pl-10 border border-gray-200 rounded-lg focus:outline-[#00b207] text-sm"
                />
                <FaSearch className="absolute left-3 top-4 text-gray-400" />
             </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#1A1A1A] border-b pb-2">Top Categories</h3>
            <ul className="space-y-3">
              {categories.map((cat, index) => (
                <li key={index} className="flex justify-between text-sm text-[#4D4D4D] hover:text-[#00b207] cursor-pointer group">
                  <span className="group-hover:translate-x-1 transition-transform">{cat.name}</span>
                  <span className="text-gray-400">({cat.count})</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#1A1A1A] border-b pb-2">Popular Tag</h3>
            <div className="flex flex-wrap gap-2">
              {["Healthy", "Low fat", "Vegetarian", "Bread", "Vitamins", "Snacks"].map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-[12px] text-[#4D4D4D] hover:bg-[#00b207] hover:text-white cursor-pointer transition-all">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* --- Our Gallery Section (ডাইনামিক ও রেসপনসিভ) --- */}
          <div>
             <h3 className="text-lg font-bold mb-4 text-[#1A1A1A] border-b pb-2">Our Gallery</h3>
             <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4 gap-2">
                {galleryImages.map((item, index) => (
                  <div 
                    key={index} 
                    className="group relative h-16 w-full bg-gray-100 rounded-lg overflow-hidden cursor-pointer shadow-sm hover:ring-2 hover:ring-[#00b207] transition-all"
                    title={item.name}
                  >
                     <img 
                        src={item.url} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                     />                     
                  </div>
                ))}
             </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="w-full lg:w-3/4">
          <div className="flex justify-between items-center mb-8">
             <div className="flex items-center gap-2 text-sm text-gray-500">
                Sort by: 
                <select className="border-none font-bold text-gray-800 bg-transparent focus:ring-0 cursor-pointer">
                  <option>Latest</option>
                  <option>Oldest</option>
                </select>
             </div>
             <p className="text-sm font-bold text-[#1A1A1A]">52 <span className="text-gray-400 font-normal">Results Found</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogData.map((blog) => (
              <div key={blog.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300">
                <div className="relative h-60 bg-gray-200 overflow-hidden">
                  <img src={blog.image} alt="blog" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-4 bg-white p-2 rounded text-center shadow-md">
                    <span className="block font-bold text-[#1A1A1A] text-lg">{blog.date}</span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase">{blog.month}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex gap-4 text-[12px] text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><FaTag className="text-[#00b207]" /> {blog.category}</span>
                    <span className="flex items-center gap-1"><FaUser className="text-[#00b207]" /> By {blog.admin}</span>
                    <span className="flex items-center gap-1"><FaComments className="text-[#00b207]" /> {blog.comments}</span>
                  </div>
                  <h2 className="text-md font-bold text-[#1A1A1A] mb-4 group-hover:text-[#00b207] transition-colors">
                    {blog.title}
                  </h2>
                  <button className="text-[#00b207] text-sm font-bold flex items-center gap-2 group/btn">
                    Read More <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Blog;
