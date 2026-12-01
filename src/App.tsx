import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Home from './routes/Home';
import JournalBook from './routes/JournalBook';
import PiggyBank from './routes/PiggyBank';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/journal/:year" element={<JournalBook />} />
          <Route path="/journal/:year/:month/:day" element={<JournalBook />} />
          <Route path="/piggybank" element={<Home />} />
          <Route path="/piggybank/:year" element={<PiggyBank />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
