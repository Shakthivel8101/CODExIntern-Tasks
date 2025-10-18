import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav className="flex justify-center items-center bg-gray-900 p-4 border-b-2 border-gray-700">
      <Link to="/" className="text-white text-lg font-medium p-2 mx-3 rounded-md hover:bg-gray-700 transition duration-150">
        Home (Generator)
      </Link>
      <Link to="/translator" className="text-yellow-400 text-lg font-medium p-2 mx-3 rounded-md border-2 border-yellow-500 hover:bg-yellow-900 transition duration-150">
        Translator App (WIP)
      </Link>
      <span className="text-gray-500 ml-8 text-sm italic hidden sm:block">
        Hooks Demo Project | Slab 1
      </span>
    </nav>
  );
}

export default NavBar;