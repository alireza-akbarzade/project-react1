import React, { useState } from "react";

const Categories = ({categories , filtermenus}) => {

  const [classbtn,setClassbtn] = useState('all')
  

  return (
    <div className="btn-container">
      {
        categories.map((category , index )=> (
          <button
          key={index}
            type="button"
            
            className={category=== classbtn? 'filter-btn highlight':"filter-btn"}
            onClick={()=>{
              setClassbtn(category)
              filtermenus(category)
            }}
          >
            {category}
          </button>
        ))
      }


    </div>
  );
};

export default Categories;
