import React from 'react';
import { Outlet } from 'react-router-dom';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Outlet />
    </div>
  );
}

