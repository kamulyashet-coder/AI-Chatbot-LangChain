// // export default function Home(){
// //   return(
// //   <>
// //     <h1 font-sans text-4xl text-blue-800 border-2 >Welcome to Next.js!</h1>
// //     <p>This is the home page.</p>
// //     <div className="h-90  w-full bg-gray-800">
// //       <p className="text-white w-1/2 text-justify">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.</p>
// //     </div>
// //     <button className="h-10 w-25 border-2 mt-4 ml-6 text-white bg-blue-400 rounded-md">Signup</button>
    
// //     <div className="h-40 w-90  mt-4 ml-6 text-white mt-5 ml-10 bg-red-400 rounded-md">card
// //       <p>This is a cord.</p>
// //     </div>

    
// //     <div className="h-40 w-90  mt-4 ml-6 text-white mt-5 ml-10 bg-red-400 rounded-md shadow-md shadow-amber-200">card
// //       <p>This is a cord.</p>
// //     </div>
    
// //     <div className="h-40 w-90  mt-4 ml-6 text-white mt-5 ml-10 bg-red-400 rounded-md">card
// //       <p>This is a cord.</p>
// //     </div>
// //   </>
// //   )
// // }

// // "use client";
// // import {useState,useEffect} from "react";
// // export default function Home(){
// //   const [users,setUsers]=useState([]);
// //   useEffect(()=>{
// //     async function fetchUsers(){
// //     }
// //     fetchUsers()
// //   },[])

// //       try{
// // const response= await fetch("https://jsonplaceholder.typicode.com/users")
// // const data=await response.json()
// // console.log(data);

// //           console.log(response);
// //       }
// //       catch(error){
// //         console.log(error);

// //       }
// //     }
//   // const[count,setCount]=useState(0);
//   // useEffect(()=>{
//   //   console.log("Component mounted!");

//   // });
//   // useEffect(()=>{
//   //   console.log("effect 1",count);
//   // },[]);
  
//   // useEffect(()=>{
//   //   console.log("effect 3",count);
//   // },[count])
//   // useEffect(()=>{
//   //   setCount(count+1)
//   // })
  
//   // return(
//   //   <div>
//   //     <h1>Count:{count}</h1>
//   //     <button onClick={()=>setCount(count+1)}>
//   //       Increment
//   //     </button>
//   //   </div>
//   // );

// "use client"
// import { useState,useEffect } from "react"

// export default function Home(){
//   const [users,setUsers]=useState([])
//   useEffect(()=>{
//     async function fetchUsers(){
//       try{
// const response=await fetch("https://jsonplaceholder.typicode.com/users")
// const data=await response.json()
// setUsers(data)
       
//       }
//       catch(error){
//         console.log(error);
//       }
//     }
//     fetchUsers()
//   },[])
//   console.log(users) 
//   return(<>
//       {users.map((user)=>{
//         return(
//           <div key={user.id}>
//             <p>{user.name}</p>
//             <p>{user.email}</p>
//           </div>
//         )
//       })}
  
  
//   </>)
// }


// "use client";

// import { useState, useEffect } from "react";

// export default function Home() {
//   const [products, setProducts] = useState([]);
//   const [cart, setCart] = useState([]);

//   // Fetch products from API
//   useEffect(() => {
//     async function fetchProducts() {
//       try {
//         const response = await fetch("https://dummyjson.com/products");
//         const data = await response.json();

//         setProducts(data.products);
//       } catch (error) {
//         console.log(error);
//       }
//     }

//     fetchProducts();
//   }, []);

//   // Add product to cart
//   function addToCart(product) {
//     setCart((previousCart) => {
//       const existingProduct = previousCart.find(
//         (item) => item.id === product.id
//       );

//       if (existingProduct) {
//         return previousCart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...previousCart, { ...product, quantity: 1 }];
//     });
//   }

//   // Increase quantity
//   function increaseQuantity(id) {
//     setCart((previousCart) =>
//       previousCart.map((item) =>
//         item.id === id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   }

//   // Decrease quantity
//   function decreaseQuantity(id) {
//     setCart((previousCart) =>
//       previousCart
//         .map((item) =>
//           item.id === id
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   }

//   // Remove product from cart
//   function removeFromCart(id) {
//     setCart((previousCart) =>
//       previousCart.filter((item) => item.id !== id)
//     );
//   }

//   // Calculate total price
//   const totalAmount = cart.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   // Calculate total quantity
//   const totalItems = cart.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   return (
//     <div className="min-h-screen bg-slate-100 p-6">

//       {/* Heading */}
//       <h1 className="text-4xl font-extrabold text-center text-indigo-700 mt-5 mb-3">
//         Product Collection
//       </h1>

//       <p className="text-center text-slate-500 mb-10">
//         Explore our latest products
//       </p>

//       {/* Product Grid */}
//       <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

//         {products.map((product) => {
//           return (
//             <div
//               key={product.id}
//               className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
//             >
//               {/* Product Image */}
//               <div className="bg-slate-50 rounded-xl p-3 mb-4">
//                 <img
//                   src={product.thumbnail}
//                   alt={product.title}
//                   className="h-48 w-full object-contain hover:scale-105 transition-transform duration-300"
//                 />
//               </div>

//               {/* Product Details */}
//               <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
//                 {product.category}
//               </p>

//               <h2 className="text-xl font-bold text-slate-800 mt-2">
//                 {product.title}
//               </h2>

//               <p className="text-sm text-slate-500 mt-2 line-clamp-2">
//                 {product.description}
//               </p>

//               {/* Price and Rating */}
//               <div className="flex justify-between items-center mt-5">
//                 <p className="text-2xl font-extrabold text-indigo-700">
//                   ${product.price}
//                 </p>

//                 <span className="bg-amber-50 text-amber-600 px-3 py-2 rounded-lg text-sm font-semibold">
//                   ⭐ {product.rating}
//                 </span>
//               </div>

//               {/* Add to Cart Button */}
//               <button
//                 onClick={() => addToCart(product)}
//                 className="w-full mt-5 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors duration-200"
//               >
//                 🛒 Add to Cart
//               </button>
//             </div>
//           );
//         })}

//       </div>

//       {/* Shopping Cart Section */}
//       <div className="max-w-5xl mx-auto mt-16 mb-10">

//         <h1 className="text-3xl font-extrabold text-indigo-700 mb-6">
//           🛒 Your Shopping Cart ({totalItems} items)
//         </h1>

//         {cart.length === 0 ? (
//           <div className="bg-white rounded-2xl shadow-md p-10 text-center">
//             <p className="text-2xl mb-3">🛍️</p>
//             <h2 className="text-xl font-bold text-slate-700">
//               Your cart is empty
//             </h2>
//             <p className="text-slate-500 mt-2">
//               Add some products to see them here.
//             </p>
//           </div>
//         ) : (
//           <div className="bg-white rounded-2xl shadow-md p-6">

//             {/* Cart Products */}
//             {cart.map((item) => (
//               <div
//                 key={item.id}
//                 className="flex flex-col sm:flex-row items-center gap-5 border-b border-slate-200 py-6"
//               >
//                 {/* Product Image */}
//                 <img
//                   src={item.thumbnail}
//                   alt={item.title}
//                   className="w-28 h-28 object-contain bg-slate-50 rounded-xl p-2"
//                 />

//                 {/* Product Information */}
//                 <div className="flex-1 text-center sm:text-left">
//                   <h2 className="text-lg font-bold text-slate-800">
//                     {item.title}
//                   </h2>

//                   <p className="text-indigo-700 font-bold mt-2">
//                     ${item.price}
//                   </p>

//                   <p className="text-sm text-slate-500 mt-1">
//                     Subtotal: ${(item.price * item.quantity).toFixed(2)}
//                   </p>
//                 </div>

//                 {/* Quantity Controls */}
//                 <div className="flex items-center gap-3">
//                   <button
//                     onClick={() => decreaseQuantity(item.id)}
//                     className="bg-slate-200 hover:bg-slate-300 w-9 h-9 rounded-lg font-bold text-lg"
//                   >
//                     -
//                   </button>

//                   <span className="font-bold text-lg">
//                     {item.quantity}
//                   </span>

//                   <button
//                     onClick={() => increaseQuantity(item.id)}
//                     className="bg-indigo-600 hover:bg-indigo-700 text-white w-9 h-9 rounded-lg font-bold text-lg"
//                   >
//                     +
//                   </button>
//                 </div>

//                 {/* Remove Button */}
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="text-red-500 hover:text-red-700 font-semibold"
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}

//             {/* Cart Total */}
//             <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
//               <h2 className="text-2xl font-extrabold text-slate-800">
//                 Total: ${totalAmount.toFixed(2)}
//               </h2>

//               <button
//                 onClick={() => alert("Checkout feature coming soon!")}
//                 className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold transition-colors"
//               >
//                 Proceed to Checkout
//               </button>
//             </div>

//           </div>
//         )}
//       </div>

//     </div>
//   );
// }

// "use client";

// import { useState, useRef, useEffect } from "react";
// import ReactMarkdown from "react-markdown";

// export default function Home() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const messagesEndRef = useRef(null);

//   // Automatically scroll to the latest message
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: "smooth",
//     });
//   }, [messages, loading]);

//   // Send message to AI
//   const sendMessage = async (e) => {
//     e.preventDefault();

//     const userMessage = input.trim();

//     if (!userMessage || loading) return;

//     // Get previous conversation
//     const history = messages.map((msg) => ({
//       role: msg.role,
//       content: msg.content,
//     }));

//     // Add user message to UI
//     setMessages((prev) => [
//       ...prev,
//       {
//         role: "user",
//         content: userMessage,
//       },
//     ]);

//     setInput("");
//     setLoading(true);
//     setError("");

//     try {
//       const response = await fetch("/api/chat", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           message: userMessage,
//           history,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.error || "Something went wrong."
//         );
//       }

//       if (typeof data.reply !== "string") {
//         throw new Error("Invalid AI response.");
//       }

//       // Add AI response to conversation
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "assistant",
//           content: data.reply,
//         },
//       ]);

//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Start new conversation
//   const clearChat = () => {
//     if (loading) return;

//     setMessages([]);
//     setInput("");
//     setError("");
//   };

//   return (
//     <main className="min-h-screen bg-gray-950 text-white flex flex-col">

//       {/* Header */}
//       <header className="flex items-center justify-between p-5 border-b border-gray-800">
//         <h1 className="text-xl font-bold">
//           AI Assistant
//         </h1>

//         <button
//           onClick={clearChat}
//           disabled={loading}
//           className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-sm"
//         >
//           New Chat
//         </button>
//       </header>

//       {/* Chat area */}
//       <section className="flex-1 w-full max-w-4xl mx-auto p-5 space-y-6">

//         {/* Welcome screen */}
//         {messages.length === 0 && (
//           <div className="flex flex-col items-center justify-center min-h-[55vh] text-center">
//             <h2 className="text-3xl font-bold mb-3">
//               How can I help you?
//             </h2>

//             <p className="text-gray-400">
//               Ask me anything.
//             </p>
//           </div>
//         )}

//         {/* Messages */}
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex ${
//               msg.role === "user"
//                 ? "justify-end"
//                 : "justify-start"
//             }`}
//           >
//             <div
//               className={`max-w-[85%] rounded-2xl p-4 ${
//                 msg.role === "user"
//                   ? "bg-blue-600"
//                   : "bg-gray-800"
//               }`}
//             >
//               <p className="text-xs text-gray-300 mb-2">
//                 {msg.role === "user"
//                   ? "You"
//                   : "AI Assistant"}
//               </p>

//               <div className="leading-7 break-words">
//                 {msg.role === "assistant" ? (
//                   <ReactMarkdown
//                     components={{
//                       p: ({ children }) => (
//                         <p className="mb-3 last:mb-0">
//                           {children}
//                         </p>
//                       ),

//                       strong: ({ children }) => (
//                         <strong className="font-bold text-white">
//                           {children}
//                         </strong>
//                       ),

//                       ul: ({ children }) => (
//                         <ul className="list-disc pl-6 mb-3 space-y-1">
//                           {children}
//                         </ul>
//                       ),

//                       ol: ({ children }) => (
//                         <ol className="list-decimal pl-6 mb-3 space-y-1">
//                           {children}
//                         </ol>
//                       ),

//                       h1: ({ children }) => (
//                         <h1 className="text-xl font-bold mb-3">
//                           {children}
//                         </h1>
//                       ),

//                       h2: ({ children }) => (
//                         <h2 className="text-lg font-bold mb-2">
//                           {children}
//                         </h2>
//                       ),

//                       code: ({ children }) => (
//                         <code className="bg-gray-950 text-blue-300 px-1 rounded">
//                           {children}
//                         </code>
//                       ),
//                     }}
//                   >
//                     {msg.content}
//                   </ReactMarkdown>
//                 ) : (
//                   <p className="whitespace-pre-wrap">
//                     {msg.content}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}

//         {/* Loading indicator */}
//         {loading && (
//           <div className="text-gray-400 animate-pulse">
//             AI is thinking...
//           </div>
//         )}

//         {/* Error message */}
//         {error && (
//           <div className="text-red-400 text-sm">
//             {error}
//           </div>
//         )}

//         <div ref={messagesEndRef} />

//       </section>

//       {/* Input section */}
//       <footer className="sticky bottom-0 bg-gray-950 border-t border-gray-800 p-5">

//         <form
//           onSubmit={sendMessage}
//           className="max-w-4xl mx-auto flex gap-3"
//         >
//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Ask anything..."
//             disabled={loading}
//             className="flex-1 rounded-xl bg-gray-800 border border-gray-700 px-4 py-3 outline-none focus:border-blue-500 disabled:opacity-50"
//           />

//           <button
//             type="submit"
//             disabled={loading || !input.trim()}
//             className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-medium"
//           >
//             Send
//           </button>
//         </form>

//         <p className="text-center text-xs text-gray-500 mt-3">
//           AI can make mistakes. Verify important information.
//         </p>

//       </footer>

//     </main>
//   );
// }

// "use client";

// import { useState, useRef, useEffect } from "react";
// import ReactMarkdown from "react-markdown";

// export default function Home() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const messagesEndRef = useRef(null);

//   // Automatically scroll to the latest message
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: "smooth",
//     });
//   }, [messages, loading]);

//   // Send message to AI
//   const sendMessage = async (e) => {
//     e.preventDefault();

//     const userMessage = input.trim();

//     if (!userMessage || loading) return;

//     // Get previous conversation
//     const history = messages.map((msg) => ({
//       role: msg.role,
//       content: msg.content,
//     }));

//     // Add user message to UI
//     setMessages((prev) => [
//       ...prev,
//       {
//         role: "user",
//         content: userMessage,
//       },
//     ]);

//     setInput("");
//     setLoading(true);
//     setError("");

//     try {
//       const response = await fetch("/api/chat", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           message: userMessage,
//           history,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.error || "Something went wrong."
//         );
//       }

//       if (typeof data.reply !== "string") {
//         throw new Error("Invalid AI response.");
//       }

//       // Add AI response to conversation
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "assistant",
//           content: data.reply,
//         },
//       ]);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Start new conversation
//   const clearChat = () => {
//     if (loading) return;

//     setMessages([]);
//     setInput("");
//     setError("");
//   };

//   return (
//     <main className="min-h-screen bg-gray-950 text-white flex flex-col">

//       {/* Header */}
//       <header className="flex items-center justify-between p-5 border-b border-gray-800">
//         <h1 className="text-xl font-bold">
//           AI Assistant
//         </h1>

//         <button
//           onClick={clearChat}
//           disabled={loading}
//           className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-sm"
//         >
//           New Chat
//         </button>
//       </header>

//       {/* Chat area */}
//       <section className="flex-1 w-full max-w-4xl mx-auto p-5 space-y-6">

//         {/* Welcome screen */}
//         {messages.length === 0 && (
//           <div className="flex flex-col items-center justify-center min-h-[55vh] text-center">
//             <h2 className="text-3xl font-bold mb-3">
//               How can I help you?
//             </h2>

//             <p className="text-gray-400">
//               Ask me anything.
//             </p>
//           </div>
//         )}

//         {/* Messages */}
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex ${
//               msg.role === "user"
//                 ? "justify-end"
//                 : "justify-start"
//             }`}
//           >
//             <div
//               className={`max-w-[85%] rounded-2xl p-4 ${
//                 msg.role === "user"
//                   ? "bg-blue-600"
//                   : "bg-gray-800"
//               }`}
//             >
//               <p className="text-xs text-gray-300 mb-2">
//                 {msg.role === "user"
//                   ? "You"
//                   : "AI Assistant"}
//               </p>

//               <div className="leading-7 break-words">
//                 {msg.role === "assistant" ? (
//                   <ReactMarkdown
//                     components={{
//                       p: ({ children }) => (
//                         <p className="mb-3 last:mb-0">
//                           {children}
//                         </p>
//                       ),

//                       strong: ({ children }) => (
//                         <strong className="font-bold text-white">
//                           {children}
//                         </strong>
//                       ),

//                       ul: ({ children }) => (
//                         <ul className="list-disc pl-6 mb-3 space-y-1">
//                           {children}
//                         </ul>
//                       ),

//                       ol: ({ children }) => (
//                         <ol className="list-decimal pl-6 mb-3 space-y-1">
//                           {children}
//                         </ol>
//                       ),

//                       h1: ({ children }) => (
//                         <h1 className="text-xl font-bold mb-3">
//                           {children}
//                         </h1>
//                       ),

//                       h2: ({ children }) => (
//                         <h2 className="text-lg font-bold mb-2">
//                           {children}
//                         </h2>
//                       ),

//                       code: ({ children }) => (
//                         <code className="bg-gray-950 text-blue-300 px-1 rounded">
//                           {children}
//                         </code>
//                       ),
//                     }}
//                   >
//                     {msg.content}
//                   </ReactMarkdown>
//                 ) : (
//                   <p className="whitespace-pre-wrap">
//                     {msg.content}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}

//         {/* Loading indicator */}
//         {loading && (
//           <div className="text-gray-400 animate-pulse">
//             AI is thinking...
//           </div>
//         )}

//         {/* Error message */}
//         {error && (
//           <div className="text-red-400 text-sm">
//             {error}
//           </div>
//         )}

//         <div ref={messagesEndRef} />

//       </section>

//       {/* Input section */}
//       <footer className="sticky bottom-0 bg-gray-950 border-t border-gray-800 p-5">

//         <form
//           onSubmit={sendMessage}
//           className="max-w-4xl mx-auto flex gap-3"
//         >
//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Ask anything..."
//             disabled={loading}
//             className="flex-1 rounded-xl bg-gray-800 border border-gray-700 px-4 py-3 outline-none focus:border-blue-500 disabled:opacity-50"
//           />

//           <button
//             type="submit"
//             disabled={loading || !input.trim()}
//             className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-medium"
//           >
//             Send
//           </button>
//         </form>

//         <p className="text-center text-xs text-gray-500 mt-3">
//           AI can make mistakes. Verify important information.
//         </p>

//       </footer>

//     </main>
//   );
// }








"use client";

import { useEffect, useState } from "react";

const API_KEY = "63506ac7d3ac4adabf831319260112";

const popularCities = [
  "Udupi",
  "Mangalore",
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "London",
];

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchWeather(place) {
    const location = (place || city).trim();

    if (!location) {
      setError("Please enter a city or place name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const url =
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=no`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error?.message || "Unable to fetch weather information."
        );
      }

      setWeather(data);
      setCity(location);
    } catch (err) {
      setError(
        err.message || "Unable to connect. Please check your internet."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    searchWeather("Udupi");
  }, []);

  return (
    <main className="weather-page">
      <div className="container">

        <header className="topbar">
          <div className="brand">
            <span className="brand-icon">☀</span>
            <span>SkyCast</span>
          </div>
          <span className="live-label">
            <span className="live-dot"></span>
            LIVE WEATHER
          </span>
        </header>

        <section className="hero">
          <p className="eyebrow">WEATHER FORECAST</p>

          <h1>
            Discover the weather
            <br />
            <span>wherever you are.</span>
          </h1>

          <p className="subtitle">
            Search any city in the world and explore its current weather.
          </p>

          <form
            className="search-box"
            onSubmit={(e) => {
              e.preventDefault();
              searchWeather(city);
            }}
          >
            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search city, country or location..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search →"}
            </button>
          </form>

          <div className="popular">
            <span>Popular:</span>
            {popularCities.map((place) => (
              <button
                key={place}
                type="button"
                onClick={() => {
                  setCity(place);
                  searchWeather(place);
                }}
              >
                {place}
              </button>
            ))}
          </div>
        </section>

        {loading && (
          <div className="message-card">
            <div className="loader"></div>
            <p>Getting the latest weather...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-card">
            <span>⚠</span>
            <div>
              <strong>Weather unavailable</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {weather && !loading && (
          <>
            <section className="weather-card">

              <div className="weather-top">
                <div>
                  <p className="small-label">CURRENT WEATHER</p>
                  <h2>{weather.location.name}</h2>
                  <p className="location">
                    {weather.location.region
                      ? weather.location.region + ", "
                      : ""}
                    {weather.location.country}
                  </p>
                  <p className="local-time">
                    Local time: {weather.location.localtime}
                  </p>
                </div>

                <div className="condition">
                  <img
                    src={`https:${weather.current.condition.icon}`}
                    alt={weather.current.condition.text}
                  />
                  <p>{weather.current.condition.text}</p>
                </div>
              </div>

              <div className="temperature">
                <h3>{Math.round(weather.current.temp_c)}°</h3>
                <span>C</span>
              </div>

              <p className="feels">
                Feels like {weather.current.feelslike_c}°C
              </p>

              <div className="weather-divider"></div>

              <h3 className="details-heading">
                Today's Weather Details
              </h3>

              <div className="details-grid">
                <WeatherDetail
                  icon="💧"
                  title="Humidity"
                  value={`${weather.current.humidity}%`}
                />

                <WeatherDetail
                  icon="💨"
                  title="Wind Speed"
                  value={`${weather.current.wind_kph} km/h`}
                />

                <WeatherDetail
                  icon="☀️"
                  title="UV Index"
                  value={weather.current.uv}
                />

                <WeatherDetail
                  icon="🌡️"
                  title="Feels Like"
                  value={`${weather.current.feelslike_c}°C`}
                />

                <WeatherDetail
                  icon="📊"
                  title="Pressure"
                  value={`${weather.current.pressure_mb} mb`}
                />

                <WeatherDetail
                  icon="👁️"
                  title="Visibility"
                  value={`${weather.current.vis_km} km`}
                />
              </div>

              <p className="updated">
                Last updated: {weather.current.last_updated}
              </p>
            </section>
          </>
        )}

        <footer>
          <p>SkyCast · Your weather, your world.</p>
          <span>Weather data powered by WeatherAPI</span>
        </footer>

      </div>
    </main>
  );
}

function WeatherDetail({ icon, title, value }) {
  return (
    <div className="detail-item">
      <span className="detail-icon">{icon}</span>
      <div>
        <p>{title}</p>
        <h4>{value}</h4>
      </div>
    </div>
  );
}
