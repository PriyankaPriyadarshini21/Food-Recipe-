// import React, { useState } from 'react';
// import recipeData from '../data/recipes.json';
// import './RecipeFilterPage.css';

// const filtersList = {
//   Diet: ['Veggies', 'Dairy'],
//   Allergies: ['Gluten', 'Lorem'],
//   Cuisines: ['Pakistani', 'Indian', 'Persian', 'British', 'Irish'],
//   Goals: ['Weight Loss', 'Get Active']
// };

// const RecipeFilterPage = () => {
//   const initialFilterState = {
//     Diet: [],
//     Allergies: [],
//     Cuisines: [],
//     Goals: []
//   };

//   const [selectedFilters, setSelectedFilters] = useState(initialFilterState);
//   const [liked, setLiked] = useState({});
//   const [comments, setComments] = useState({});
//   const [visibleCount, setVisibleCount] = useState(6); // Load 6 recipes initially

//   const handleFilterChange = (section, option) => {
//     setSelectedFilters(prev => {
//       const alreadySelected = prev[section]?.includes(option);
//       return {
//         ...prev,
//         [section]: alreadySelected
//           ? prev[section].filter(opt => opt !== option)
//           : [...prev[section], option]
//       };
//     });
//     setVisibleCount(6); // Reset visible count when filters change
//   };

//   const clearAllFilters = () => {
//     setSelectedFilters(initialFilterState);
//     setVisibleCount(6); // Reset visible count
//   };

//   const toggleLike = (id) => {
//     setLiked(prev => ({ ...prev, [id]: !prev[id] }));
//   };

//   const handleComment = (id) => {
//     const comment = prompt('Enter your comment:');
//     if (comment) {
//       setComments(prev => ({ ...prev, [id]: comment }));
//     }
//   };

//   const filteredData = recipeData.filter(recipe => {
//     return Object.entries(selectedFilters).every(([section, selectedOptions]) => {
//       if (selectedOptions.length === 0) return true;
//       return selectedOptions.some(option =>
//         recipe[section.toLowerCase()]?.includes(option)
//       );
//     });
//   });

//   const visibleRecipes = filteredData.slice(0, visibleCount);
//   const hasMore = visibleCount < filteredData.length;

//   return (
//     <div className="page-container">
// <div className="filter-panel">
//   <h5>Filters</h5>
//   {Object.entries(filtersList).map(([section, options]) => (
//     <div key={section} className="filter-section">
//       <h6>{section}</h6>
//       {options.map(opt => (
//         <div key={opt} className="filter-option">
//           <input
//             type="checkbox"
//             id={`${section}-${opt}`}
//             checked={selectedFilters[section]?.includes(opt) || false}
//             onChange={() => handleFilterChange(section, opt)}
//           />
//           <label htmlFor={`${section}-${opt}`}>{opt}</label>
//         </div>
//       ))}
//     </div>
//   ))}
//   <button onClick={clearAllFilters} className="clear-button">
//     Clear All Filters
//   </button>
// </div>
// <div className="recipes-section">
//   <div className="recipe-grid">
//     {visibleRecipes.map(recipe => (
//       <div key={recipe.id} className="recipe-card">
//         <img src={recipe.image} alt={recipe.title} />
//         <div className="recipe-card-content">
//           <p className="recipe-meta">{recipe.tag}</p>
//           <h6>{recipe.title}</h6>
//           <p className="recipe-time">{recipe.time}</p>
//           <p>⭐ {recipe.rating}</p>
//           <div className="actions">
//             <button onClick={() => toggleLike(recipe.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
//               {liked[recipe.id] ? '❤️' : '🤍'}
//             </button>
//             <button onClick={() => handleComment(recipe.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
//               💬
//             </button>
//           </div>
//           {comments[recipe.id] && (
//             <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'gray' }}>
//               Comment: {comments[recipe.id]}
//             </p>
//           )}
//         </div>
//       </div>
//     ))}
//   </div>

//   {hasMore && (
//     <div className="load-more-container">
//       <button onClick={() => setVisibleCount(prev => prev + 6)} className="load-more-button">
//         Load More
//       </button>
//     </div>
//   )}
// </div>
// </div>
//   );
// };

// export default RecipeFilterPage;


import React, { useState } from 'react';
import recipeData from '../data/recipes.json';
import './RecipeFilterPage.css';

const filtersList = {
  Diet: ['Veggies', 'Dairy'],
  Allergies: ['Gluten', 'Lorem'],
  Cuisines: ['Pakistani', 'Indian', 'Persian', 'British', 'Irish'],
  Goals: ['Weight Loss', 'Get Active']
};

const RecipeFilterPage = () => {
  const initialFilterState = {
    Diet: [],
    Allergies: [],
    Cuisines: [],
    Goals: []
  };

  const [selectedFilters, setSelectedFilters] = useState(initialFilterState);
  const [liked, setLiked] = useState({});
  const [comments, setComments] = useState({});
  const [visibleCount, setVisibleCount] = useState(6); // Load 6 recipes initially

  const handleFilterChange = (section, option) => {
    setSelectedFilters(prev => {
      const alreadySelected = prev[section]?.includes(option);
      return {
        ...prev,
        [section]: alreadySelected
          ? prev[section].filter(opt => opt !== option)
          : [...prev[section], option]
      };
    });
    setVisibleCount(6); // Reset visible count when filters change
  };

  const clearAllFilters = () => {
    setSelectedFilters(initialFilterState);
    setVisibleCount(6); // Reset visible count
  };

  const toggleLike = (id) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleComment = (id) => {
    const comment = prompt('Enter your comment:');
    if (comment) {
      setComments(prev => ({ ...prev, [id]: comment }));
    }
  };

  const filteredData = recipeData.filter(recipe => {
    return Object.entries(selectedFilters).every(([section, selectedOptions]) => {
      if (selectedOptions.length === 0) return true;
      return selectedOptions.some(option =>
        recipe[section.toLowerCase()]?.includes(option)
      );
    });
  });

  const visibleRecipes = filteredData.slice(0, visibleCount);
  const hasMore = visibleCount < filteredData.length;

  return (
    <div className="page-container">
<div className="filter-panel">
  <h5>Filters</h5>
  {Object.entries(filtersList).map(([section, options]) => (
    <div key={section} className="filter-section">
      <h6>{section}</h6>
      {options.map(opt => (
        <div key={opt} className="filter-option">
          <input
            type="checkbox"
            id={`${section}-${opt}`}
            checked={selectedFilters[section]?.includes(opt) || false}
            onChange={() => handleFilterChange(section, opt)}
          />
          <label htmlFor={`${section}-${opt}`}>{opt}</label>
        </div>
      ))}
    </div>
  ))}
  <button onClick={clearAllFilters} className="clear-button">
    Clear All Filters
  </button>
</div>
<div className="recipes-section">
  <div className="recipe-grid">
    {visibleRecipes.map(recipe => (
      <div key={recipe.id} className="recipe-card">
        <img src={recipe.image} alt={recipe.title} className="recipe-image" />
        <div className="recipe-card-content">
          <p className="recipe-meta">{recipe.tag}</p>
          <div className="recipe-title-row">
            <h6>{recipe.title}</h6>
            <div className="rating">⭐ {recipe.rating}</div>
          </div>
          <p className="recipe-time">{recipe.time}</p>
          <div className="actions">
            <button
              onClick={() => toggleLike(recipe.id)}
              className="icon-button"
            >
              {liked[recipe.id] ? '❤️' : '🤍'}
            </button>
            <button
              onClick={() => handleComment(recipe.id)}
              className="icon-button"
            >
              💬
            </button>
          </div>
          {comments[recipe.id] && (
            <p className="comment-text">
              Comment: {comments[recipe.id]}
            </p>
          )}
        </div>
      </div>
    ))}
  </div>


  {hasMore && (
    <div className="load-more-container">
      <button onClick={() => setVisibleCount(prev => prev + 6)} className="load-more-button">
        Load More
      </button>
    </div>
  )}
</div>
</div>
  );
};

export default RecipeFilterPage;




