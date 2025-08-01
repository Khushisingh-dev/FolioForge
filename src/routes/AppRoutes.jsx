import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import HomePage from '../pages/HomePage';
import GeneratorPage from '../pages/GeneratorPage';
import TemplateOne from '../templates/TemplateOne';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'generate',
        element: <GeneratorPage />,
      },
      {
        path: 'preview',
        element: <TemplateOne />,
      },
    ],
  },
]);

export default router;
