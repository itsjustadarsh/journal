import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import BackgroundAmbience from './BackgroundAmbience';

export default function AppShell() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <BackgroundAmbience />
      <Navigation />
      <main className="relative z-10 flex-1 flex flex-col pt-20 pb-10">
        <Outlet />
      </main>
    </div>
  );
}
