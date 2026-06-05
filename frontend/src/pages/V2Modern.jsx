import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MODELS, FILTER_OPTIONS } from "../mock";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Search, MapPin, Heart, Star, Filter, ChevronDown, Globe,
  BadgeCheck, Crown, Sparkles, Flame, Camera, ArrowUpRight
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem
} from "../components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";
import { Slider } from "../components/ui/slider";
import { Checkbox } from "../components/ui/checkbox";

function Header() {
  return (
    <header className="sticky top-[36px] z-50 backdrop-blur-md bg-zinc-950/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">
        <Link to="/v2" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 grid place-items-center text-white font-black">F</div>
          <span className="text-white font-black tracking-tight text-lg">Fatal<span className="text-pink-400">Models</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 ml-2">
          {["Female","Male","Trans","Couples","Agencies"].map(n=>(
            <a key={n} className={`px-3 py-1.5 text-sm rounded-full ${n==="Female"?"bg-pink-500/15 text-pink-300":"text-zinc-300 hover:text-white hover:bg-white/5"}`}>{n}</a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 w-full max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500"/>
            <Input placeholder="Search city, name, services..." className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus-visible:ring-pink-400"/>
          </div>
          <Button variant="ghost" size="icon" className="text-zinc-300 hover:text-white hover:bg-white/5"><Globe className="h-5 w-5"/></Button>
          <Button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:opacity-90 text-white border-0">Join</Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-rose-500/5 to-transparent"/>
      <div className="max-w-7xl mx-auto px-4 py-10 relative">
        <div className="flex items-center gap-2 text-pink-300 text-xs uppercase tracking-[0.25em]">
          <Sparkles className="h-3.5 w-3.5"/> London · England · UK
        </div>
        <h1 className="mt-3 text-4xl md:text-5xl font-black tracking-tight text-white">
          Discover the city’s most <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">refined companions</span>
        </h1>
        <p className="mt-3 text-zinc-400 max-w-2xl">Curated, verified profiles. Real-time availability. Filter by neighborhood, services and languages — discreet from start to finish.</p>
      </div>
    </section>
  );
}

function Chip({ active, children, onClick }) {
  return (
    <button onClick={onClick} className={`px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap border transition ${active?"bg-pink-500/15 text-pink-200 border-pink-500/40":"bg-white/5 text-zinc-300 border-white/10 hover:bg-white/10 hover:text-white"}`}>{children}</button>
  );
}

function FilterDrawer({ filters, setFilters }) {
  const toggle = (key, val) => {
    setFilters(f => {
      const arr = f[key] || [];
      return { ...f, [key]: arr.includes(val) ? arr.filter(x=>x!==val) : [...arr, val] };
    });
  };
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"><Filter className="h-4 w-4 mr-2"/>All filters</Button>
      </SheetTrigger>
      <SheetContent className="bg-zinc-950 border-l border-white/10 text-white overflow-y-auto">
        <SheetHeader><SheetTitle className="text-white">Filters</SheetTitle></SheetHeader>
        <div className="mt-4 space-y-6 text-sm">
          <div>
            <div className="flex justify-between mb-2 text-zinc-300"><span>Age</span><span>{filters.age[0]}–{filters.age[1]}</span></div>
            <Slider value={filters.age} min={18} max={60} step={1} onValueChange={(v)=>setFilters({...filters, age:v})}/>
          </div>
          <div>
            <div className="flex justify-between mb-2 text-zinc-300"><span>Price</span><span>£{filters.price[0]}–£{filters.price[1]}</span></div>
            <Slider value={filters.price} min={0} max={1000} step={50} onValueChange={(v)=>setFilters({...filters, price:v})}/>
          </div>
          {[["Neighborhoods","neighborhoods",FILTER_OPTIONS.neighborhoods],["Services","services",FILTER_OPTIONS.services],["Languages","languages",FILTER_OPTIONS.languages],["Ethnicity","ethnicities",FILTER_OPTIONS.ethnicities]].map(([label,key,opts])=>(
            <div key={key}>
              <div className="text-zinc-200 font-semibold mb-2">{label}</div>
              <div className="flex flex-wrap gap-2">
                {opts.map(o=>(
                  <button key={o} onClick={()=>toggle(key,o)} className={`px-3 py-1 rounded-full text-xs border ${filters[key].includes(o)?"bg-pink-500/20 text-pink-200 border-pink-500/40":"bg-white/5 text-zinc-300 border-white/10"}`}>{o}</button>
                ))}
              </div>
            </div>
          ))}
          <div className="space-y-2 pt-2 border-t border-white/10">
            <label className="flex items-center gap-2"><Checkbox checked={filters.verifiedOnly} onCheckedChange={v=>setFilters({...filters, verifiedOnly:!!v})} className="data-[state=checked]:bg-pink-500 data-[state=checked]:border-pink-500"/> Verified only</label>
            <label className="flex items-center gap-2"><Checkbox checked={filters.onlineOnly} onCheckedChange={v=>setFilters({...filters, onlineOnly:!!v})} className="data-[state=checked]:bg-pink-500 data-[state=checked]:border-pink-500"/> Online now</label>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function FilterBar({ filters, setFilters, sort, setSort }) {
  const quick = [
    { label:"Verified", on:filters.verifiedOnly, click:()=>setFilters({...filters, verifiedOnly:!filters.verifiedOnly}) },
    { label:"Online",   on:filters.onlineOnly,   click:()=>setFilters({...filters, onlineOnly:!filters.onlineOnly}) },
  ];
  const togglePill = (key, v) => setFilters(f=>({...f, [key]: f[key].includes(v)?f[key].filter(x=>x!==v):[...f[key],v]}));
  return (
    <div className="sticky top-[100px] z-40 bg-zinc-950/85 backdrop-blur-md border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 overflow-x-auto">
        <FilterDrawer filters={filters} setFilters={setFilters}/>
        {quick.map(q => <Chip key={q.label} active={q.on} onClick={q.click}>{q.label}</Chip>)}
        {FILTER_OPTIONS.neighborhoods.slice(0,6).map(n=>(
          <Chip key={n} active={filters.neighborhoods.includes(n)} onClick={()=>togglePill("neighborhoods",n)}>{n}</Chip>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                Sort: {sort} <ChevronDown className="h-4 w-4 ml-2"/>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-zinc-900 border-white/10 text-white">
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/10"/>
              {["Recent","Top rated","Price low→high","Price high→low"].map(o=>(
                <DropdownMenuCheckboxItem key={o} checked={sort===o} onCheckedChange={()=>setSort(o)}>{o}</DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}

function Card({ m }) {
  return (
    <Link to={`/profile/${m.id}`} className="group relative block fade-in">
      <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-white/5">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img src={m.image} alt={m.name} loading="lazy" className="img-zoom w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"/>
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {m.premium && <Badge className="bg-amber-400/95 text-amber-950 border-0 gap-1"><Crown className="h-3 w-3"/>VIP</Badge>}
            {m.verified && <Badge className="bg-emerald-500/90 text-white border-0 gap-1"><BadgeCheck className="h-3 w-3"/>Verified</Badge>}
          </div>
          <button className="absolute top-3 right-3 h-9 w-9 rounded-full grid place-items-center bg-white/10 backdrop-blur-md text-white hover:bg-pink-500 transition">
            <Heart className="h-4 w-4"/>
          </button>
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2">
                  {m.online && <span className="h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30"/>}
                  <h3 className="text-xl font-bold tracking-tight">{m.name} <span className="font-light text-white/80">· {m.age}</span></h3>
                </div>
                <div className="flex items-center gap-1 text-[12px] text-zinc-300 mt-1">
                  <MapPin className="h-3 w-3"/> {m.neighborhood}, {m.city}
                </div>
              </div>
              <div className="text-right">
                <div className="text-pink-300 font-bold">£{m.price}</div>
                <div className="text-[10px] text-zinc-400 -mt-0.5">per hour</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-zinc-300">
              <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400"/> {m.rating}</span>
              <span className="opacity-60">·</span>
              <span className="flex items-center gap-1"><Camera className="h-3 w-3"/> {m.photos}</span>
              <span className="opacity-60">·</span>
              <span>{m.height}cm</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {m.services.slice(0,3).map(s=>(
                <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-white">{s}</span>
              ))}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-pink-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"/>
          <div className="absolute right-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <div className="h-9 w-9 rounded-full grid place-items-center bg-white text-pink-600"><ArrowUpRight className="h-4 w-4"/></div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function V2Modern() {
  const [filters, setFilters] = useState({age:[18,60], price:[0,1000], neighborhoods:[], services:[], languages:[], ethnicities:[], hair:[], verifiedOnly:false, onlineOnly:false});
  const [sort, setSort] = useState("Recent");

  const filtered = useMemo(()=>{
    let list = MODELS.filter(m=>{
      if (m.age < filters.age[0] || m.age > filters.age[1]) return false;
      if (m.price < filters.price[0] || m.price > filters.price[1]) return false;
      if (filters.neighborhoods.length && !filters.neighborhoods.includes(m.neighborhood)) return false;
      if (filters.services.length && !filters.services.some(s=>m.services.includes(s))) return false;
      if (filters.languages.length && !filters.languages.some(s=>m.languages.includes(s))) return false;
      if (filters.ethnicities.length && !filters.ethnicities.includes(m.ethnicity)) return false;
      if (filters.verifiedOnly && !m.verified) return false;
      if (filters.onlineOnly && !m.online) return false;
      return true;
    });
    if (sort==="Top rated") list = [...list].sort((a,b)=>b.rating-a.rating);
    if (sort==="Price low→high") list = [...list].sort((a,b)=>a.price-b.price);
    if (sort==="Price high→low") list = [...list].sort((a,b)=>b.price-a.price);
    return list;
  }, [filters, sort]);

  return (
    <div className="bg-zinc-950 min-h-screen">
      <Header />
      <Hero />
      <FilterBar filters={filters} setFilters={setFilters} sort={sort} setSort={setSort}/>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-zinc-300">
            <Flame className="h-4 w-4 text-pink-400"/>
            <span className="text-sm"><span className="text-white font-semibold">{filtered.length}</span> results in London</span>
          </div>
          <span className="text-xs text-zinc-500">Page 6 of 12</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(m => <Card key={m.id} m={m}/>)}
        </div>

        <div className="flex items-center justify-center gap-1 mt-10">
          {[1,2,3,4,5,6,7,8,9,10,11,12].map(p=>(
            <button key={p} className={`h-9 min-w-9 px-3 rounded-md text-sm font-medium transition ${p===6?"bg-gradient-to-r from-pink-500 to-rose-500 text-white":"bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10 hover:text-white"}`}>{p}</button>
          ))}
        </div>
      </main>

      <footer className="border-t border-white/5 mt-8 py-8 text-center text-xs text-zinc-500">
        © 2025 FatalModels · 18+ Only · All rights reserved
      </footer>
    </div>
  );
}
