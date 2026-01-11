// import { useEffect, useState } from "react";
// function Search() {

//   // Holds the value of the search input
//   let [search, setSearch] = useState("");

//   // Stores the search result product list
//   let [searchResult, setSeacrhResult] = useState(null);

//   // Updates the search state when typing in the input
//   let handleSearch = (e) => {
//     setSearch(e.target.value);
//   };

//   // Runs API call when the search value changes
//   useEffect(() => {

//     // Only run API if search length is greater than 3
//     if (search.length > 3) {

//       // Wait for 1 second after typing stops before fetching
//       const timer = setTimeout(() => {

//         // Fetch search results from DummyJSON API
//         fetch(`https://dummyjson.com/products/search?q=${search}`)
//           .then((res) => res.json())

//           // Set the products array to state
//           .then((data) => setSeacrhResult(data.products));
//       }, 1000);

//       // Clear previous timer if user keeps typing
//       return () => clearTimeout(timer);
//     }
//   }, [search]);

//   return (
//     <>
//       {/* Full page section */}
//       <section className="bg-blue-100 h-[100vh] relative">
//         <div className="container">

//           {/* Search card */}
//           <div className="search_card bg-white p-5 absolute left-[50%] top-5 -translate-x-[50%] rounded-lg w-[90%] w-1/1 mx-5 mx-auto shadow-lg">

//             {/* Title */}
//             <h1 className="title text-xl text-[#000] font-bold mb-5">
//               Search Product
//             </h1>

//             {/* Search input */}
//             <input
//               onChange={handleSearch}
//               className="w-full border-b-1 focus:outline-none border-b-blue-300 p-3"
//               type="search"
//               placeholder="search product"
//             />

//             {/* Search results */}
//             <div className="card-body mt-5">

//               {/* 4-column grid */}
//               <div className="grid grid-cols-4 gap-5">

//                 {/* If search results exist */}
//                 {searchResult && searchResult.length > 0 ? (

//                   // Loop through each product and display
//                   searchResult.map((item, index) => {
//                     return (

//                       // Single product card
//                       <div className="card bg-white shadow-lg p-5 rounded-lg">

//                         {/* Product image */}
//                         <img src={item.thumbnail} alt="" />

//                         {/* Product title */}
//                         <h2 className="text-sm">{item.title}</h2>

//                         {/* Product description */}
//                         <p className="text-sm">{item.description}</p>

//                         {/* Original price */}
//                         <span className="text-sm">
//                           <b>price:</b> ${item.price}
//                         </span>
//                         <br />

//                         {/* Discount price */}
//                         <span className="text-sm">
//                           <b>discount price:</b>{" "}
//                           <del>${item.discountPercentage}</del>
//                         </span>
//                       </div>
//                     );
//                   })
//                    // Show this message if no products found
//                 ) : (<h2>No result found</h2>)}     
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Search;

import { useEffect, useState } from "react";

function Search() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [searchResult, setSearchResult] = useState([]);

  // 20+ vegetables list
  const vegetables = [
    "potato", "tomato", "onion", "garlic", "ginger",
    "carrot", "cabbage", "cauliflower", "broccoli",
    "spinach", "lettuce", "cucumber", "eggplant",
    "brinjal", "okra", "pumpkin", "radish",
    "beetroot", "capsicum", "pepper", "chili",
    "peas", "beans", "corn", "zucchini"
  ];

  // 🔹 fetch ALL products once
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  // 🔹 filter vegetables on search
  useEffect(() => {
    if (search.length > 2) {
      const timer = setTimeout(() => {
        const filtered = products.filter(
          (item) =>
            vegetables.some((veg) =>
              item.title.toLowerCase().includes(veg)
            ) &&
            item.title.toLowerCase().includes(search.toLowerCase())
        );

        setSearchResult(filtered);
      }, 500);

      return () => clearTimeout(timer);
    } else {
      setSearchResult([]);
    }
  }, [search, products]);

  return (
    <section className="bg-blue-100 min-h-screen relative">
      <div className="container mx-auto">

        <div className="bg-white p-5 absolute left-1/2 top-5 -translate-x-1/2 rounded-lg w-[90%] shadow-lg">
          <h1 className="text-xl font-bold mb-5">
            Search Vegetables
          </h1>

          <input
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-b border-blue-300 p-3 outline-none"
            type="search"
            placeholder="Search"
          />

          <div className="mt-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">

              {searchResult.length > 0 ? (
                searchResult.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white shadow-lg p-4 rounded-lg"
                  >
                    <img
                      src={item.thumbnail}
                      className="w-full h-[150px] object-cover"
                      alt={item.title}
                    />
                    <h2 className="text-sm font-semibold mt-2">
                      {item.title}
                    </h2>
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {item.description}
                    </p>
                    <p className="text-sm mt-1">
                      <b>Price:</b> ${item.price}
                    </p>
                  </div>
                ))
              ) : (
                search.length > 2 && (
                  <h2 className="col-span-4 text-center text-gray-600">
                    No vegetable found 
                  </h2>
                )
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Search;





