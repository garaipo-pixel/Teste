import "./App.css";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import V1Classic from "./pages/V1Classic";
import V2Modern from "./pages/V2Modern";
import V3Editorial from "./pages/V3Editorial";
import ProfileDetail from "./pages/ProfileDetail";

function VersionSwitcher() {
  const linkBase =
    "px-3 py-1.5 text-xs font-semibold rounded-full transition-colors";
  const active = "bg-white text-pink-600 shadow";
  const idle = "text-white/90 hover:bg-white/10";
  return (
    <div className="sticky top-0 z-[60] w-full bg-gradient-to-r from-pink-600 to-rose-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
        <span className="text-[11px] tracking-widest uppercase opacity-90">
          Template Preview · escolha uma versão
        </span>
        <div className="flex gap-2">
          <NavLink to="/" end className={({isActive})=>`${linkBase} ${isActive?active:idle}`}>V1 · Classic</NavLink>
          <NavLink to="/v2" className={({isActive})=>`${linkBase} ${isActive?active:idle}`}>V2 · Modern</NavLink>
          <NavLink to="/v3" className={({isActive})=>`${linkBase} ${isActive?active:idle}`}>V3 · Editorial</NavLink>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <VersionSwitcher />
        <Routes>
          <Route path="/" element={<V1Classic />} />
          <Route path="/v2" element={<V2Modern />} />
          <Route path="/v3" element={<V3Editorial />} />
          <Route path="/profile/:id" element={<ProfileDetail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
