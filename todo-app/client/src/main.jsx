import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import './index.css';
import App from './App.jsx';
import MissingConvexConfig from './MissingConvexConfig.jsx';
import { TaskProvider } from './TaskContext.jsx';

const convexUrl = import.meta.env.VITE_CONVEX_URL?.replace(/\/+$/, '');
const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {convex ? (
      <ConvexProvider client={convex}>
        <TaskProvider>
          <App />
        </TaskProvider>
      </ConvexProvider>
    ) : (
      <MissingConvexConfig />
    )}
  </StrictMode>,
);
