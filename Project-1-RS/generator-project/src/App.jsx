import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import Pages and Components
import NavBar from './components/NavBar';
import RandomStringGenerator from './pages/RandomStringGenerator';
import ReducerCounter from './components/ReducerCounter'; 

function HomeDemoPage() {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-8">Hooks Demonstration (Home)</h1>
      <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-xl mb-8">
        <RandomStringGenerator />
      </div>
      <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-xl">
        <ReducerCounter />
      </div>
    </div>
  );
}

function TranslatorPlaceholder() {
  return (
    <div className="flex items-center justify-center p-10 bg-gray-900 min-h-screen">
      <h1 className="text-4xl font-bold text-yellow-400">
        Translator App Goes Here (Task 1)
      </h1>
    </div>
  );
}


function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <NavBar />
      <Routes>
        {/* Route 1: Home page showing the Generator and Counter */}
        <Route path="/" element={<HomeDemoPage />} />

        {/* Route 2: Placeholder for the main Translator application */}
        <Route path="/translator" element={<TranslatorPlaceholder />} />
      </Routes>
    </div>
  );
}

export default App;