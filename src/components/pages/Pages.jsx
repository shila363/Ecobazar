import React from 'react';
import { 
  Search, Calendar, User, MessageCircle, Facebook, Twitter, 
  Instagram, ArrowRight, Home, Share2 
} from 'lucide-react';

const Page = () => {
  return (
    <div className="bg-white min-h-screen">
      
      {/* ১. ব্রেডক্রাম্ব সেকশন */}
      <div 
        className="w-full h-24 bg-gray-800 bg-cover bg-center flex items-center px-10 border-b border-gray-100" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000')", 
              
        }}
      >        
        <div className="relative z-10 flex items-center gap-2 text-xs md:text-sm">
          <Home size={16} className="text-gray-400 hover:text-white cursor-pointer transition" />
         
          <span className="text-gray-400 hover:text-white cursor-pointer transition">Home</span>
          <span className="text-gray-600 font-bold">{'>'}</span>
          <span className="text-green-500 font-medium">Pages</span>
        </div>
      </div>

      {/* ২. মেইন কন্টেন্ট এরিয়া */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-6 md:py-10 flex flex-col lg:flex-row gap-10">
        
        {/* বাম দিকের ব্লগ কন্টেন্ট */}
        <main className="lg:w-2/3 w-full">
          <div className="rounded-lg overflow-hidden mb-6 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1000" 
              alt="Blog" 
              className="w-full h-auto object-cover transform group-hover:scale-105 transition duration-500" 
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] md:text-xs text-gray-500 mb-4 uppercase font-bold">
            <span className="text-green-600 hover:underline cursor-pointer">🏷️ Food</span>
            <span className="flex items-center gap-1 hover:text-green-600 cursor-pointer transition"><User size={14} className="text-green-600" /> By Admin</span>
            <span className="flex items-center gap-1 hover:text-green-600 cursor-pointer transition"><MessageCircle size={14} className="text-green-600" /> 65 Comments</span>
          </div>

          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight hover:text-green-700 transition cursor-default">
            Maecenas tempor urna sed quam mollis, a placerat dui fringill Suspendisse.
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-6 mb-8 gap-4">
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?u=1" className="w-10 h-10 rounded-full border hover:border-green-500 transition cursor-pointer" alt="Author" />
              <div>
                <p className="font-bold text-sm text-gray-800 hover:text-green-600 cursor-pointer transition">Cameron Williamson</p>
                <p className="text-xs text-gray-400">4 April, 2021 • 6 min read</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Facebook size={18} className="text-gray-400 hover:text-blue-600 cursor-pointer transition transform hover:-translate-y-1" />
              <Twitter size={18} className="text-gray-400 hover:text-blue-400 cursor-pointer transition transform hover:-translate-y-1" />
              <Instagram size={18} className="text-gray-400 hover:text-pink-600 cursor-pointer transition transform hover:-translate-y-1" />
              <Share2 size={18} className="text-gray-400 hover:text-green-600 cursor-pointer transition transform hover:-translate-y-1" />
            </div>
          </div>

          <article className="text-gray-600 text-sm md:text-base leading-relaxed space-y-6">
            <p className="text-lg font-semibold text-gray-800 italic border-l-4 border-green-500 pl-4 bg-gray-50 py-2">
              "Maecenas lacinia felis nec placerat sollicitudin. Quisque placerat dolor at scelerisque imperdiet."
            </p>
            <p>Maecenas elementum in risus sed condimentum. Duis convallis ante ac tempus maximus. Fusce malesuada sed velit ut dictum.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
              <img src="https://images.unsplash.com/photo-1597362868479-dfbc087926bc?q=80&w=500" className="rounded-lg shadow hover:shadow-lg transition duration-300 cursor-pointer" alt="Sub 1" />
              <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" className="rounded-lg shadow hover:shadow-lg transition duration-300 cursor-pointer" alt="Sub 2" />
            </div>
          </article>

          {/* ব্যানার */}
          <div className="mt-10 rounded-xl overflow-hidden relative min-h-[160px] flex items-center px-6 md:px-10 bg-black text-white group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=1000" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition duration-700" alt="Banner" />
            <div className="relative z-10">
              <p className="text-[10px] uppercase tracking-widest text-green-400 font-bold mb-1">Summer Sales</p>
              <h3 className="text-xl md:text-2xl font-bold">Fresh Fruit <span className="text-gray-300 text-xs md:text-sm block sm:inline">Up to 56% OFF</span></h3>
              <button className="mt-4 flex items-center gap-2 bg-green-500 hover:bg-green-600 px-6 py-2 rounded-full font-bold text-xs md:text-sm transition-all transform hover:scale-105 active:scale-95">Shop Now <ArrowRight size={16}/></button>
            </div>
          </div>

          {/* কমেন্ট ফর্ম */}
          <section className="mt-16">
            <h3 className="text-xl md:text-2xl font-bold mb-6">Leave a Comment</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700">Full Name</label>
                <input type="text" placeholder="Your Name" className="border rounded p-3 text-sm focus:ring-2 focus:ring-green-400 outline-none transition" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700">Email</label>
                <input type="email" placeholder="Your Email" className="border rounded p-3 text-sm focus:ring-2 focus:ring-green-400 outline-none transition" />
              </div>
              <div className="flex flex-col gap-1 col-span-full">
                <label className="text-xs font-semibold text-gray-700">Message</label>
                <textarea rows="4" placeholder="Write your comment..." className="border rounded p-3 text-sm focus:ring-2 focus:ring-green-400 outline-none transition"></textarea>
              </div>
              <button className="bg-green-600 text-white font-bold py-3 px-8 rounded-full w-full sm:w-max hover:bg-green-700 transition transform hover:-translate-y-1">Post Comment</button>
            </form>
          </section>
        </main>

        {/* ৩. সাইডবার */}
        <aside className="lg:w-1/3 w-full space-y-10">
          
          {/* সার্চ বক্স */}
          <div className="relative group">
            <input type="text" placeholder="Search..." className="w-full border rounded-lg py-3 pl-10 pr-4 text-sm outline-none group-focus-within:border-green-500 transition" />
            <Search className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-green-500 transition" size={18} />
          </div>

          {/* ক্যাটাগরি */}
          <div>
            <h4 className="font-bold text-lg mb-4 border-b pb-2">Top Categories</h4>
            <div className="space-y-3">
              {['Fresh Fruit', 'Vegetables', 'Cooking', 'Snacks', 'Beverages', 'Beauty & Health'].map((cat, i) => (
                <div key={i} className="flex justify-between text-sm text-gray-600 hover:text-green-600 cursor-pointer transition group">
                  <span className="group-hover:translate-x-1 transition-transform">{cat}</span> 
                  <span className="text-gray-400">(45)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Tags */}
          <div>
            <h4 className="font-bold text-lg mb-4 border-b pb-2">Popular Tag</h4>
            <div className="flex flex-wrap gap-2">
              {['Healthy', 'Low Fat', 'Vegetarian', 'Bread', 'Kid Foods', 'Vitamins', 'Snacks', 'Tiffin', 'Launch', 'Dinner'].map(tag => (
                <span 
                  key={tag} 
                  className="px-4 py-1.5 bg-gray-100 rounded-full text-xs text-gray-700 hover:bg-green-600 hover:text-white cursor-pointer transition-all duration-300 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* ৪. গ্যালারি (আপনার চাওয়া ফলের ছবি সহ) */}
          <div>
            <h4 className="font-bold text-lg mb-4 border-b pb-2">Our Gallery</h4>
            <div className="grid grid-cols-4 gap-2">
              {[
                "https://images.unsplash.com/photo-1519996529931-28324d5a630e?q=80&w=200", // Strawberry
                "https://images.unsplash.com/photo-1528825871115-3581a5387919?q=80&w=200", // Banana
                "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=200", // Orange
                "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=200", // Apple
                "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=200", // Grapes
                "https://images.unsplash.com/photo-1550258114-b0d2475b539d?q=80&w=200", // Pineapple
                "https://images.unsplash.com/photo-1523049673857-eb18f1d7b562?q=80&w=200", // Avocado
                "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=200"  // Pomegranate
              ].map((imgUrl, i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded-md overflow-hidden cursor-pointer group shadow-sm">
                  <img 
                    src={imgUrl} 
                    alt={`fruit-${i}`} 
                    className="w-full h-full object-cover group-hover:scale-125 group-hover:opacity-80 transition duration-500" 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ৫. রিসেন্ট পোস্ট (আপডেটেড ইমেজ সহ) */}
          <div>
            <h4 className="font-bold text-lg mb-4 border-b pb-2">Recently Added</h4>
            <div className="space-y-4">
              {[
                { title: "Curabitur porttitor orci eget neque accumsan.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=150" },
                { title: "Eget neque accumsan porttitor orci eget.", img: "https://images.unsplash.com/photo-1547514701-42782101795e?q=80&w=150" },
                { title: "Accumsan porttitor orci eget neque.", img: "https://images.unsplash.com/photo-1540333032872-5b1290adc56c?q=80&w=150" }
              ].map((post, i) => (
                <div key={i} className="flex gap-3 items-start group cursor-pointer">
                  <img src={post.img} className="w-20 h-16 rounded-md object-cover flex-shrink-0 group-hover:brightness-75 transition" alt="post" />
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-gray-800 leading-snug group-hover:text-green-600 transition">{post.title}</h5>
                    <p className="text-[10px] text-gray-400 flex items-center gap-1"><Calendar size={10}/> Apr 25, 2021</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default Page;









