import { GalaxyCanvas } from './canvas/GalaxyCanvas';
import { Overlay } from './components/ui/Overlay';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import {
  useKeyboardNavigation,
  useReducedMotionPreference,
  useWheelNavigation,
} from './hooks/useKeyboardNavigation';

export default function App() {
  useKeyboardNavigation();
  useWheelNavigation();
  useReducedMotionPreference();
  useBackgroundMusic();

  return (
    <main className="app-shell">
      <GalaxyCanvas />
      <Overlay />
    </main>
  );
}
