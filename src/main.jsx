import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { PortfolioProvider } from './context/PortfolioContext';
import { ThemeProvider } from './context/ThemeContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PortfolioProvider>
      <ThemeProvider>
        <RouterProvider router={AppRoutes} />
      </ThemeProvider>
    </PortfolioProvider>
  </React.StrictMode>
);
