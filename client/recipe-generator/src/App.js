// import React, { useEffect, useRef, useState } from "react";
// import "./App.css";

// const RecipeCard = ({ onSubmit }) => {
//   const [ingredients, setIngredients] = useState("");
//   const [mealType, setMealType] = useState("");
//   const [cuisine, setCuisine] = useState("");
//   const [cookingTime, setCookingTime] = useState("");
//   const [complexity, setComplexity] = useState("");

//   const handleSubmit = () => {
//     const recipeData = {
//       ingredients,
//       mealType,
//       cuisine,
//       cookingTime,
//       complexity,
//     };
//     onSubmit(recipeData);
//   };

//   return (
//     <div className="w-[400px] border rounded-lg overflow-hidden shadow-lg">
//       <div className="px-6 py-4">
//         <div className="font-bold text-xl mb-2">Recipe Generator</div>
//         <div className="mb-4">
//           <label
//             className="block text-gray-700 text-sm font-bold mb-2"
//             htmlFor="ingredients"
//           >
//             Ingredients
//           </label>
//           <input
//             className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//             id="ingredients"
//             type="text"
//             placeholder="Enter ingredients"
//             value={ingredients}
//             onChange={(e) => setIngredients(e.target.value)}
//           />
//         </div>
//         <div className="mb-4">
//           <label
//             className="block text-gray-700 text-sm font-bold mb-2"
//             htmlFor="mealType"
//           >
//             Meal Type
//           </label>
//           <select
//             className="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline"
//             id="mealType"
//             value={mealType}
//             onChange={(e) => setMealType(e.target.value)}
//           >
//             <option value="Breakfast">Breakfast</option>
//             <option value="Lunch">Lunch</option>
//             <option value="Dinner">Dinner</option>
//             <option value="Snack">Snack</option>
//           </select>
//         </div>
//         <div className="mb-4">
//           <label
//             className="block text-gray-700 text-sm font-bold mb-2"
//             htmlFor="cuisine"
//           >
//             Cuisine Preference
//           </label>
//           <input
//             className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
//             id="cuisine"
//             type="text"
//             placeholder="e.g., Italian, Mexican"
//             value={cuisine}
//             onChange={(e) => setCuisine(e.target.value)}
//           />
//         </div>
//         <div className="mb-4">
//           <label
//             className="block text-gray-700 text-sm font-bold mb-2"
//             htmlFor="cookingTime"
//           >
//             Cooking Time
//           </label>
//           <select
//             className="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline"
//             id="cookingTime"
//             value={cookingTime}
//             onChange={(e) => setCookingTime(e.target.value)}
//           >
//             <option value="Less than 30 minutes">Less than 30 minutes</option>
//             <option value="30-60 minutes">30-60 minutes</option>
//             <option value="More than 1 hour">More than 1 hour</option>
//           </select>
//         </div>
//         <div className="mb-4">
//           <label
//             className="block text-gray-700 text-sm font-bold mb-2"
//             htmlFor="complexity"
//           >
//             Complexity
//           </label>
//           <select
//             className="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline"
//             id="complexity"
//             value={complexity}
//             onChange={(e) => setComplexity(e.target.value)}
//           >
//             <option value="Beginner">Beginner</option>
//             <option value="Intermediate">Intermediate</option>
//             <option value="Advanced">Advanced</option>
//           </select>
//         </div>
//         <div className="px-6 py-4">
//           <button
//             className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
//             type="button"
//             onClick={handleSubmit}
//           >
//             Generate Recipe
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// function App() {
//   const [recipeData, setRecipeData] = useState(null);
//   const [recipeText, setRecipeText] = useState("");

//   let eventSourceRef = useRef(null);

//   useEffect(() => {
//     closeEventStream(); // Close any existing connection
//   }, []);

//   useEffect(() => {
//     if (recipeData) {
//       closeEventStream(); // Close any existing connection
//       initializeEventStream(); // Open a new connection
//     }
//   }, [recipeData]);

//   // Function to initialize the event stream
//   const initializeEventStream = () => {
//     const recipeInputs = {... recipeData };

//     // Construct query parameters
//     const queryParams = new URLSearchParams(recipeInputs).toString();
//     // Open an SSE connection with these query parameters
//     const url = `http://localhost:3001/recipeStream?${queryParams}`;
//     eventSourceRef.current = new EventSource(url);

//     eventSourceRef.current.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       console.log(data);

//       if (data.action === "close") {
//         closeEventStream();
//       } else if (data.action === "chunk") {
//         setRecipeText((prev) => prev + data.chunk);
//       }
//     };

//     eventSourceRef.current.onerror = () => {
//       eventSourceRef.current.close();
//     };
//   };

//   // Function to close the event stream
//   const closeEventStream = () => {
//     if (eventSourceRef.current) {
//       eventSourceRef.current.close();
//       eventSourceRef.current = null;
//     }
//   };

//   async function onSubmit(data) {
//     // update state
//     setRecipeText('')
//     setRecipeData(data);
//   }

//   return (
//     <div className="App">
//       <div className="flex flex-row h-full my-4 gap-2 justify-center">
//         <RecipeCard onSubmit={onSubmit} />
//         <div className="w-[400px] h-[565px] text-xs text-gray-600 p-4 border rounded-lg shadow-xl whitespace-pre-line overflow-y-auto">
//           {recipeText}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;


// import React, { useEffect, useRef, useState } from "react";
// import "./App.css";

// const RecipeCard = ({ onSubmit }) => {
//   const [ingredients, setIngredients] = useState("");
//   const [mealType, setMealType] = useState("");
//   const [cuisine, setCuisine] = useState("");
//   const [cookingTime, setCookingTime] = useState("");
//   const [complexity, setComplexity] = useState("");

//   const handleSubmit = () => {
//     const recipeData = {
//       ingredients,
//       mealType,
//       cuisine,
//       cookingTime,
//       complexity,
//     };
//     onSubmit(recipeData);
//   };

//   return (
//     <div className="w-[400px] bg-white/30 backdrop-blur-md border border-white/50 rounded-3xl shadow-2xl transition-transform duration-500 hover:scale-[1.03] hover:shadow-blue-400/40">
//       <div className="px-6 py-6">
//         <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center">
//           🍳 Recipe Generator
//         </h2>

//         <div className="space-y-4 animate-fade-in">
//           <div>
//             <label className="block text-gray-700 text-sm font-bold mb-2">
//               Ingredients
//             </label>
//             <input
//               className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
//               id="ingredients"
//               type="text"
//               placeholder="Enter ingredients"
//               value={ingredients}
//               onChange={(e) => setIngredients(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 text-sm font-bold mb-2">
//               Meal Type
//             </label>
//             <select
//               className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
//               id="mealType"
//               value={mealType}
//               onChange={(e) => setMealType(e.target.value)}
//             >
//               <option value="Breakfast">Breakfast</option>
//               <option value="Lunch">Lunch</option>
//               <option value="Dinner">Dinner</option>
//               <option value="Snack">Snack</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-gray-700 text-sm font-bold mb-2">
//               Cuisine Preference
//             </label>
//             <input
//               className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
//               id="cuisine"
//               type="text"
//               placeholder="e.g., Italian, Mexican"
//               value={cuisine}
//               onChange={(e) => setCuisine(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 text-sm font-bold mb-2">
//               Cooking Time
//             </label>
//             <select
//               className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
//               id="cookingTime"
//               value={cookingTime}
//               onChange={(e) => setCookingTime(e.target.value)}
//             >
//               <option value="Less than 30 minutes">
//                 Less than 30 minutes
//               </option>
//               <option value="30-60 minutes">30-60 minutes</option>
//               <option value="More than 1 hour">More than 1 hour</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-gray-700 text-sm font-bold mb-2">
//               Complexity
//             </label>
//             <select
//               className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
//               id="complexity"
//               value={complexity}
//               onChange={(e) => setComplexity(e.target.value)}
//             >
//               <option value="Beginner">Beginner</option>
//               <option value="Intermediate">Intermediate</option>
//               <option value="Advanced">Advanced</option>
//             </select>
//           </div>

//           <div className="pt-4 text-center">
//             <button
//               className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-blue-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all duration-300 hover:shadow-lg active:scale-95"
//               type="button"
//               onClick={handleSubmit}
//             >
//               ⚡ Generate Recipe
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// function App() {
//   const [recipeData, setRecipeData] = useState(null);
//   const [recipeText, setRecipeText] = useState("");
//   let eventSourceRef = useRef(null);

//   useEffect(() => {
//     closeEventStream(); // Close any existing connection
//   }, []);

//   useEffect(() => {
//     if (recipeData) {
//       closeEventStream();
//       initializeEventStream();
//     }
//   }, [recipeData]);

//   const initializeEventStream = () => {
//     const recipeInputs = { ...recipeData };
//     const queryParams = new URLSearchParams(recipeInputs).toString();
//     const url = `http://localhost:3001/recipeStream?${queryParams}`;
//     eventSourceRef.current = new EventSource(url);

//     eventSourceRef.current.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       console.log(data);

//       if (data.action === "close") {
//         closeEventStream();
//       } else if (data.action === "chunk") {
//         setRecipeText((prev) => prev + data.chunk);
//       }
//     };

//     eventSourceRef.current.onerror = () => {
//       eventSourceRef.current.close();
//     };
//   };

//   const closeEventStream = () => {
//     if (eventSourceRef.current) {
//       eventSourceRef.current.close();
//       eventSourceRef.current = null;
//     }
//   };

//   async function onSubmit(data) {
//     setRecipeText("");
//     setRecipeData(data);
//   }

//   return (
//     <div
//       className="App min-h-screen flex flex-col items-center justify-center py-10 bg-cover bg-center relative"
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80')",
//       }}
//     >
//       {/* Overlay for readability */}
//       <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/60 via-white/70 to-blue-100/50 backdrop-blur-sm"></div>

//       <div className="relative z-10 text-center">
//         <h1 className="text-5xl font-extrabold text-blue-900 mb-8 animate-pulse drop-shadow-lg">
//           🧠 Smart Recipe Generator
//         </h1>

//         <div className="flex flex-col md:flex-row gap-8 justify-center items-start">
//           <RecipeCard onSubmit={onSubmit} />

//           <div className="w-[400px] h-[565px] bg-white/50 backdrop-blur-md border border-white/50 text-sm text-gray-800 p-5 rounded-3xl shadow-2xl overflow-y-auto whitespace-pre-line animate-fade-in relative">
//             {recipeText ? (
//               <p className="animate-slide-up">{recipeText}</p>
//             ) : (
//               <p className="text-gray-500 italic text-center mt-40 animate-pulse">
//                 Your recipe will appear here... 🍲
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;
import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const RecipeCard = ({ onSubmit }) => {
  const [ingredients, setIngredients] = useState("");
  const [mealType, setMealType] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [cookingTime, setCookingTime] = useState("");
  const [complexity, setComplexity] = useState("");

  const handleSubmit = () => {
    const recipeData = {
      ingredients,
      mealType,
      cuisine,
      cookingTime,
      complexity,
    };
    onSubmit(recipeData);
  };

  return (
    <div className="w-[400px] bg-white/30 backdrop-blur-md border border-white/50 rounded-3xl shadow-2xl transition-transform duration-500 hover:scale-[1.03] hover:shadow-blue-400/40">
      <div className="px-6 py-6">
        <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center">
          🍳 Recipe Generator
        </h2>

        <div className="space-y-4 animate-fade-in">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Ingredients
            </label>
            <input
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
              type="text"
              placeholder="Enter ingredients"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Meal Type
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
              value={mealType}
              onChange={(e) => setMealType(e.target.value)}
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Snack">Snack</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Cuisine Preference
            </label>
            <input
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
              type="text"
              placeholder="e.g., Italian, Mexican"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Cooking Time
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
              value={cookingTime}
              onChange={(e) => setCookingTime(e.target.value)}
            >
              <option value="Less than 30 minutes">Less than 30 minutes</option>
              <option value="30-60 minutes">30-60 minutes</option>
              <option value="More than 1 hour">More than 1 hour</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Complexity
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-inner"
              value={complexity}
              onChange={(e) => setComplexity(e.target.value)}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="pt-4 text-center">
            <button
              className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-blue-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all duration-300 hover:shadow-lg active:scale-95"
              type="button"
              onClick={handleSubmit}
            >
              ⚡ Generate Recipe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [recipeData, setRecipeData] = useState(null);
  const [recipeText, setRecipeText] = useState("");
  const [loading, setLoading] = useState(false);
  let eventSourceRef = useRef(null);

  useEffect(() => {
    closeEventStream();
  }, []);

  useEffect(() => {
    if (recipeData) {
      closeEventStream();
      initializeEventStream();
    }
  }, [recipeData]);

  const initializeEventStream = () => {
    const recipeInputs = { ...recipeData };
    const queryParams = new URLSearchParams(recipeInputs).toString();
    const url = `http://localhost:3001/recipeStream?${queryParams}`;

    setLoading(true);
    eventSourceRef.current = new EventSource(url);

    eventSourceRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.action === "close") {
        setLoading(false);
        closeEventStream();
      } else if (data.action === "chunk") {
        setRecipeText((prev) => prev + data.chunk);
      }
    };

    eventSourceRef.current.onerror = () => {
      eventSourceRef.current.close();
      setLoading(false);
    };
  };

  const closeEventStream = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
  };

  async function onSubmit(data) {
    setRecipeText("");
    setLoading(true);
    setRecipeData(data);
  }

  return (
    <div
      className="App min-h-screen flex flex-col items-center justify-center py-10 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/60 via-white/70 to-blue-100/50 backdrop-blur-sm"></div>

      <div className="relative z-10 text-center">
        <h1 className="text-5xl font-extrabold text-blue-900 mb-8 animate-pulse drop-shadow-lg">
          🧠 Smart Recipe Generator
        </h1>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-start">
          <RecipeCard onSubmit={onSubmit} />

          <div className="w-[400px] h-[565px] bg-white/50 backdrop-blur-md border border-white/50 text-sm text-gray-800 p-5 rounded-3xl shadow-2xl overflow-y-auto whitespace-pre-line animate-fade-in relative">

            {loading ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 mt-20">
                <span className="text-6xl food-loading">🍔</span>
                <p className="text-gray-600 text-sm italic animate-pulse">
                  Cooking your recipe...
                </p>
              </div>
            ) : recipeText ? (
              <p className="animate-slide-up">{recipeText}</p>
            ) : (
              <p className="text-gray-500 italic text-center mt-40 animate-pulse">
                Your recipe will appear here... 🍲
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
