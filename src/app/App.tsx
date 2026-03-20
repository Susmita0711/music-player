import { RouterProvider } from 'react-router';
import { router } from './routes';
import { PlayerProvider } from './context/PlayerContext';

export default function App() {
  return (
    <PlayerProvider>
      <div className="dark">
        <RouterProvider router={router} />
      </div>
    </PlayerProvider>
  );
}
