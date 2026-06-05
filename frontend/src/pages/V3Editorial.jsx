import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MODELS, FILTER_OPTIONS } from "../mock";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Slider } from "../components/ui/slider";
import { Checkbox } from "../components/ui/checkbox";
import {
  Search, MapPin, Heart, Star, BadgeCheck, Crown, ChevronRight, Sparkles,
  Phone, MessageCircle, ChevronDown
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuTrigger,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem
} from "../components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";
import CardCarousel from "../components/CardCarousel";

const SERIF = { fontFamily: "'Playfair Display', Georgia, serif" };

function TopBar() {
  return (
    <div className="bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between text-[11px] text-stone-500">
        <span className="tracking-[0.25em] uppercase">An invitation-only directory</span>
        <div className="flex items-center gap-5">
          <a className="hover:text-pink-700">Member login</a>
          <a className="hover:text-pink-700">Apply</a>
          <a className="hover:text-pink-700">EN · PT</a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center gap-8">
        <Link to="/v3" className="flex items-baseline gap-1">
          <span style={SERIF} className="text-3xl font-bold text-stone-900">Fatal</span>
          <span style={SERIF} className="text-3xl italic font-bold text-pink-700">Models</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 ml-6 text-sm tracking-wide">
          {["Women","Men","Trans","Couples","Tours","Journal"].map(n=>(
            <a key={n} className={`uppercase tracking-[0.18em] text-[11px] ${n==="Women"?"text-pink-700 border-b border-pink-700 pb-1":"text-stone-600 hover:text-stone-900"}`}>{n}</a>
          ))}
        </nav>
        <div className="ml-auto relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400"/>
          <Input placeholder="Search by name or city" className="pl-9 border-stone-200 bg-stone-50 focus-visible:ring-pink-300"/>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex items-center gap-2 text-[11px] text-stone-500 tracking-[0.25em] uppercase">
          <ChevronRight className="h-3 w-3"/> London · England · United Kingdom
        </div>
        <h1 style={SERIF} className="mt-3 text-5xl md:text-6xl font-semibold text-stone-900 leading-[1.05]">
          Women of <span className="italic text-pink-700">London</span>
        </h1>
        <p className="mt-4 max-w-xl text-stone-600 leading-relaxed">An editorial selection of independent companions — photographed, verified and presented with the discretion of a private salon.</p>
        <div className="mt-6 flex items-center gap-2 text-[12px] text-stone-500">
          <Sparkles className="h-3.5 w-3.5 text-pink-700"/>
          Updated July 2025 · page 6 / 12
        </div>
      </div>
    </section>
  );
}

function FilterPanel({ filters, setFilters }) {
  const toggle = (key, val) => {
    setFilters(f => {
      const arr = f[key] || [];
      return { ...f, [key]: arr.includes(val) ? arr.filter(x=>x!==val) : [...arr, val] };
    });
  };
  return (
    <div className="space-y-7 text-sm">
      <div>
        <div style={SERIF} className="text-xl text-stone-900">Age</div>
        <div className="mt-3"><Slider value={filters.age} min={18} max={60} step={1} onValueChange={v=>setFilters({...filters, age:v})}/></div>
        <div className="flex justify-between mt-2 text-xs text-stone-500"><span>{filters.age[0]}</span><span>{filters.age[1]}</span></div>
      </div>
      <div>
        <div style={SERIF} className="text-xl text-stone-900">Rate (£/hr)</div>
        <div className="mt-3"><Slider value={filters.price} min={0} max={1000} step={50} onValueChange={v=>setFilters({...filters, price:v})}/></div>
        <div className="flex justify-between mt-2 text-xs text-stone-500"><span>£{filters.price[0]}</span><span>£{filters.price[1]}</span></div>
      </div>
      {[["Neighborhood","neighborhoods",FILTER_OPTIONS.neighborhoods],["Services","services",FILTER_OPTIONS.services],["Languages","languages",FILTER_OPTIONS.languages]].map(([label,key,opts])=>(
        <div key={key}>
          <div style={SERIF} className="text-xl text-stone-900 mb-3">{label}</div>
          <div className="space-y-2">
            {opts.map(o=>(
              <label key={o} className="flex items-center gap-2 text-stone-700 cursor-pointer">
                <Checkbox checked={filters[key].includes(o)} onCheckedChange={()=>toggle(key,o)} className="data-[state=checked]:bg-pink-700 data-[state=checked]:border-pink-700"/>
                {o}
              </label>
            ))}
          </div>
        </div>
      ))}
      <Button className="w-full bg-stone-900 hover:bg-stone-800">Apply Selection</Button>
    </div>
  );
}

function Card({ m, idx }) {
  return (
    <Link to={`/profile/${m.id}`} className="group block fade-in">
      <div className="card-hover relative bg-white">
        <CardCarousel images={m.gallery} alt={m.name} aspect="aspect-[4/5]" arrowStyle="editorial" className="bg-stone-100">
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {m.premium && <span className="flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase bg-stone-900 text-amber-300 px-2 py-0.5"><Crown className="h-3 w-3"/>VIP</span>}
            {m.verified && <span className="flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase bg-white/95 text-stone-900 px-2 py-0.5"><BadgeCheck className="h-3 w-3 text-pink-700"/>Verified</span>}
          </div>
          <button onClick={(e)=>{e.preventDefault();e.stopPropagation();}} className="absolute top-3 right-3 h-9 w-9 rounded-full grid place-items-center bg-white/90 hover:bg-white text-stone-800 hover:text-pink-700 transition z-10">
            <Heart className="h-4 w-4"/>
          </button>
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none">
            <div className="text-[10px] tracking-[0.3em] uppercase text-stone-500">Nº {String(idx+1).padStart(3,"0")} · {m.neighborhood}</div>
          </div>
        </CardCarousel>
        <div className="p-5">
          <div className="flex items-baseline justify-between">
            <h3 style={SERIF} className="text-2xl text-stone-900">{m.name}, <span className="italic text-stone-500">{m.age}</span></h3>
            <div className="flex items-center gap-1 text-xs text-stone-700">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500"/> {m.rating}
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-stone-500 mt-1">
            <MapPin className="h-3 w-3"/> {m.neighborhood}, {m.city}
            {m.online && <span className="ml-2 flex items-center gap-1 text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>online</span>}
          </div>
          <p className="text-[13px] text-stone-600 mt-3 leading-relaxed line-clamp-2">{m.bio}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {m.services.slice(0,3).map(s=>(
              <span key={s} className="text-[10px] uppercase tracking-[0.15em] px-2 py-0.5 border border-stone-200 text-stone-600">{s}</span>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
            <div className="text-stone-900"><span style={SERIF} className="text-xl">£{m.price}</span><span className="text-stone-400 text-xs"> /hr</span></div>
            <div className="flex items-center gap-2">
              <button onClick={(e)=>{e.preventDefault();e.stopPropagation();}} className="h-8 w-8 rounded-full grid place-items-center bg-stone-100 hover:bg-pink-50 text-stone-700 hover:text-pink-700 transition"><MessageCircle className="h-4 w-4"/></button>
              <button onClick={(e)=>{e.preventDefault();e.stopPropagation();}} className="h-8 w-8 rounded-full grid place-items-center bg-stone-900 text-white hover:bg-pink-700 transition"><Phone className="h-4 w-4"/></button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function V3Editorial() {
  const [filters, setFilters] = useState({age:[18,60], price:[0,1000], neighborhoods:[], services:[], languages:[], ethnicities:[], hair:[], verifiedOnly:false, onlineOnly:false});
  const [sort, setSort] = useState("Editorial picks");

  const filtered = useMemo(()=>{
    let list = MODELS.filter(m=>{
      if (m.age < filters.age[0] || m.age > filters.age[1]) return false;
      if (m.price < filters.price[0] || m.price > filters.price[1]) return false;
      if (filters.neighborhoods.length && !filters.neighborhoods.includes(m.neighborhood)) return false;
      if (filters.services.length && !filters.services.some(s=>m.services.includes(s))) return false;
      if (filters.languages.length && !filters.languages.some(s=>m.languages.includes(s))) return false;
      return true;
    });
    if (sort==="Top rated") list = [...list].sort((a,b)=>b.rating-a.rating);
    if (sort==="Price low to high") list = [...list].sort((a,b)=>a.price-b.price);
    return list;
  }, [filters, sort]);

  return (
    <div className="bg-white min-h-screen">
      <TopBar/>
      <Header/>
      <Hero/>

      <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between border-b border-stone-200">
        <p className="text-sm text-stone-600"><span style={SERIF} className="text-xl text-stone-900">{filtered.length}</span> companions in this volume</p>
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden border-stone-300">Filters</Button>
            </SheetTrigger>
            <SheetContent className="bg-white overflow-y-auto">
              <SheetHeader><SheetTitle style={SERIF} className="text-2xl">Refine</SheetTitle></SheetHeader>
              <div className="mt-6"><FilterPanel filters={filters} setFilters={setFilters}/></div>
            </SheetContent>
          </Sheet>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-stone-700 hover:bg-stone-100">
                {sort} <ChevronDown className="h-4 w-4 ml-2"/>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Order</DropdownMenuLabel>
              <DropdownMenuSeparator/>
              {["Editorial picks","Top rated","Price low to high","Most recent"].map(o=>(
                <DropdownMenuCheckboxItem key={o} checked={sort===o} onCheckedChange={()=>setSort(o)}>{o}</DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-10">
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24"><FilterPanel filters={filters} setFilters={setFilters}/></div>
        </aside>
        <main className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((m, i)=> <Card key={m.id} m={m} idx={i}/>)}
          </div>
          <div className="flex items-center justify-center gap-3 mt-12 text-sm text-stone-600">
            <button className="px-3 py-1.5 hover:text-pink-700">← Previous</button>
            {[5,6,7].map(p=>(
              <button key={p} className={`h-9 w-9 ${p===6?"bg-stone-900 text-white":"text-stone-700 hover:bg-stone-100"}`} style={SERIF}>{p}</button>
            ))}
            <span className="text-stone-400">…</span>
            <button className="h-9 w-9 text-stone-700 hover:bg-stone-100" style={SERIF}>12</button>
            <button className="px-3 py-1.5 hover:text-pink-700">Next →</button>
          </div>
        </main>
      </div>

      <footer className="bg-stone-900 text-stone-300 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <div style={SERIF} className="text-3xl text-white">Fatal<span className="italic text-pink-400">Models</span></div>
            <p className="mt-3 text-stone-400 text-sm leading-relaxed">An editorial directory of independent companions, presented with curatorial care.</p>
          </div>
          <div className="text-sm"><h4 className="text-white mb-3 tracking-widest text-xs uppercase">Discover</h4><ul className="space-y-1.5 text-stone-400"><li>Cities</li><li>Editorial picks</li><li>Journal</li><li>Tours</li></ul></div>
          <div className="text-sm"><h4 className="text-white mb-3 tracking-widest text-xs uppercase">Contact</h4><ul className="space-y-1.5 text-stone-400"><li>hello@fatalmodels.com</li><li>+44 20 0000 0000</li></ul></div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-stone-500">© 2025 FatalModels · 18+ only</div>
      </footer>
    </div>
  );
}
