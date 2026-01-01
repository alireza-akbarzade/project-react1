import React, { useState } from 'react';
import menus from './data';
import Categories from './Components/Categories';
import Menu from './Components/Menu';

let allCategories = [ 'all',... new Set( menus.map(menu=>(menu.category)))]

function App() {

const [allmenus,setAllmenus]= useState(menus)
const [categories, setCategories]=useState(allCategories)

const filtermenus= (category)=>{
  if (category== 'all'){
    setAllmenus(menus)
   
    return
  }
  let filteredmenus = menus.filter(menu=> menu.category == category)
  setAllmenus(filteredmenus)
 
}
  return (
    <main>
      <section className="menu section">
        <div className="title">
          <h2>our menu</h2>
          <div className="underline">
          </div>
        </div>
      </section>
      <Categories categories={categories} filtermenus={filtermenus}  />
      <Menu  allmenus={allmenus}/>
    </main>
  );
}

export default App;
