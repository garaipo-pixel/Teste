import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MODELS, FILTER_OPTIONS } from "../mock";
import { Input } from "../components/ui/input";
import { Checkbox } from "../components/ui/checkbox";
import { Slider } from "../components/ui/slider";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import CardCarousel from "../components/CardCarousel";
import {
  ChevronRight, Search, MapPin, Heart, Eye, Star, Phone,
  Mail, Menu, Globe, ShieldCheck, BadgeCheck, Camera, Crown
} from "lucide-react";

function Header() {
  return (
    <header className="bg-white border-b border-pink-100">
      <div className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-500 text-white text-[12px]">
        <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Globe className="h-3.5 w-3.5"/> EN · PT · ES</span>
            <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5"/> Verified Profiles</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 opacity-95">
            <a className="hover:underline">Advertise</a>
            <a className="hover:underline">Login</a>
            <a className="hover:underline">Register</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-pink-600 to-rose-500 grid place-items-center text-white font-black">F</div>
          <div className="leading-tight">
            <div className="text-xl font-black tracking-tight text-zinc-900">Fatal<span className="text-pink-600">Models</span></div>
            <div className="text-[10px] uppercase tracking-widest text-zinc-500">Premium Directory</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1 ml-4">
          {["Female","Male","Trans","Couples","Agencies","Tours"].map(n=>(
            <a key={n} className={`px-3 py-2 text-sm font-medium rounded-md hover:bg-pink-50 hover:text-pink-700 ${n==="Female"?"text-pink-600":"text-zinc-700"}`}>{n}</a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 w-full max-w-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"/>
            <Input placeholder="Search by name, city, neighborhood..." className="pl-9 border-pink-200 focus-visible:ring-pink-400"/>
          </div>
          <Button className="bg-pink-600 hover:bg-pink-700">Search</Button>
          <Button variant="ghost" size="icon" className="md:hidden"><Menu className="h-5 w-5"/></Button>
        </div>
      </div>
    </header>
  );
}

function Breadcrumb() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-3 text-xs text-zinc-500 flex items-center gap-1.5 flex-wrap">
      <a className="hover:text-pink-600">Home</a><ChevronRight className="h-3 w-3"/>
      <a className="hover:text-pink-600">Escorts</a><ChevronRight className="h-3 w-3"/>
      <a className="hover:text-pink-600">Female</a><ChevronRight className="h-3 w-3"/>
      <a className="hover:text-pink-600">UK</a><ChevronRight className="h-3 w-3"/>
      <a className="hover:text-pink-600">England</a><ChevronRight className="h-3 w-3"/>
      <span className="text-zinc-800 font-medium">London</span>
    </div>
  );
}

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-zinc-200 py-3">
      <button onClick={()=>setOpen(!open)} className="w-full flex items-center justify-between text-sm font-semibold text-zinc-800">
        {title}
        <ChevronRight className={`h-4 w-4 text-zinc-500 transition-transform ${open?"rotate-90":""}`}/>
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

function Sidebar({ filters, setFilters }) {
  const toggle = (key, val) => {
    setFilters(f => {
      const arr = f[key] || [];
      return { ...f, [key]: arr.includes(val) ? arr.filter(x=>x!==val) : [...arr, val] };
    });
  };
  return (
    <aside className="w-full lg:w-72 shrink-0">
      <div className="bg-white rounded-xl border border-zinc-200 p-4 sticky top-24">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-zinc-900">Filters</h3>
          <button onClick={()=>setFilters({age:[18,60],price:[0,1000],neighborhoods:[],services:[],languages:[],ethnicities:[],hair:[],verifiedOnly:false,onlineOnly:false})} className="text-xs text-pink-600 hover:underline">Reset</button>
        </div>

        <FilterSection title="Age">
          <Slider value={filters.age} min={18} max={60} step={1} onValueChange={(v)=>setFilters({...filters, age:v})} />
          <div className="flex justify-between text-xs text-zinc-600"><span>{filters.age[0]} yrs</span><span>{filters.age[1]} yrs</span></div>
        </FilterSection>

        <FilterSection title="Price (£ / hr)">
          <Slider value={filters.price} min={0} max={1000} step={50} onValueChange={(v)=>setFilters({...filters, price:v})} />
          <div className="flex justify-between text-xs text-zinc-600"><span>£{filters.price[0]}</span><span>£{filters.price[1]}</span></div>
        </FilterSection>

        <FilterSection title="Neighborhood">
          <div className="max-h-44 overflow-y-auto pr-1 space-y-1.5">
            {FILTER_OPTIONS.neighborhoods.map(n=>(
              <label key={n} className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer">
                <Checkbox checked={filters.neighborhoods.includes(n)} onCheckedChange={()=>toggle("neighborhoods",n)} className="data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600"/>
                {n}
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Services">
          {FILTER_OPTIONS.services.map(s=>(
            <label key={s} className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer">
              <Checkbox checked={filters.services.includes(s)} onCheckedChange={()=>toggle("services",s)} className="data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600"/>
              {s}
            </label>
          ))}
        </FilterSection>

        <FilterSection title="Languages" defaultOpen={false}>
          {FILTER_OPTIONS.languages.map(s=>(
            <label key={s} className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer">
              <Checkbox checked={filters.languages.includes(s)} onCheckedChange={()=>toggle("languages",s)} className="data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600"/>
              {s}
            </label>
          ))}
        </FilterSection>

        <FilterSection title="Ethnicity" defaultOpen={false}>
          {FILTER_OPTIONS.ethnicities.map(s=>(
            <label key={s} className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer">
              <Checkbox checked={filters.ethnicities.includes(s)} onCheckedChange={()=>toggle("ethnicities",s)} className="data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600"/>
              {s}
            </label>
          ))}
        </FilterSection>

        <FilterSection title="Hair" defaultOpen={false}>
          {FILTER_OPTIONS.hair.map(s=>(
            <label key={s} className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer">
              <Checkbox checked={filters.hair.includes(s)} onCheckedChange={()=>toggle("hair",s)} className="data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600"/>
              {s}
            </label>
          ))}
        </FilterSection>

        <div className="pt-3 space-y-2">
          <label className="flex items-center gap-2 text-sm text-zinc-800 cursor-pointer">
            <Checkbox checked={filters.verifiedOnly} onCheckedChange={(v)=>setFilters({...filters, verifiedOnly:!!v})} className="data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600"/>
            <BadgeCheck className="h-4 w-4 text-pink-600"/> Verified only
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-800 cursor-pointer">
            <Checkbox checked={filters.onlineOnly} onCheckedChange={(v)=>setFilters({...filters, onlineOnly:!!v})} className="data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600"/>
            <span className="h-2 w-2 rounded-full bg-emerald-500"/> Online now
          </label>
        </div>

        <Button className="w-full mt-4 bg-pink-600 hover:bg-pink-700">Apply Filters</Button>
      </div>
    </aside>
  );
}

function Card({ m }) {
  return (
    <Link to={`/profile/${m.id}`} className="group block fade-in">
      <div className="card-hover relative overflow-hidden rounded-xl bg-white border border-zinc-200">
        <CardCarousel images={m.gallery} alt={m.name} aspect="aspect-[3/4]" arrowStyle="default">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 pointer-events-none"/>
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {m.premium && <Badge className="bg-amber-400 hover:bg-amber-400 text-amber-950 border-0 gap-1"><Crown className="h-3 w-3"/>VIP</Badge>}
            {m.verified && <Badge className="bg-pink-600 hover:bg-pink-600 text-white border-0 gap-1"><BadgeCheck className="h-3 w-3"/>Verified</Badge>}
          </div>
          <button onClick={(e)=>{e.preventDefault();e.stopPropagation();}} className="absolute top-2 right-2 h-8 w-8 rounded-full grid place-items-center bg-white/85 hover:bg-white text-pink-600 backdrop-blur transition z-10">
            <Heart className="h-4 w-4"/>
          </button>
          <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[11px] text-white bg-black/55 backdrop-blur px-2 py-1 rounded-full z-10">
            <Camera className="h-3 w-3"/> {m.gallery.length}
          </div>
          <div className="absolute bottom-2 left-2 right-14 text-white z-10">
            <div className="flex items-center gap-1.5">
              {m.online && <span className="h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30"/>}
              <span className="font-bold text-lg leading-none drop-shadow">{m.name}, {m.age}</span>
            </div>
            <div className="flex items-center gap-1 text-[12px] mt-1 opacity-95">
              <MapPin className="h-3 w-3"/> {m.neighborhood}
            </div>
          </div>
        </CardCarousel>
        <div className="p-3">
          <p className="text-[12px] text-zinc-600 line-clamp-2 leading-snug">{m.bio}</p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1 text-xs text-zinc-700">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400"/>
              <span className="font-semibold">{m.rating}</span>
              <span className="text-zinc-400">({m.reviews})</span>
            </div>
            <div className="text-pink-600 font-bold text-sm">£{m.price}<span className="text-zinc-400 font-normal text-[11px]">/hr</span></div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function Pagination({ page, setPage, total }) {
  const pages = Array.from({length: total}, (_,i)=>i+1);
  return (
    <div className="flex items-center justify-center gap-1 mt-8 flex-wrap">
      <Button variant="outline" size="sm" disabled={page===1} onClick={()=>setPage(page-1)} className="border-pink-200 text-pink-700 hover:bg-pink-50">Previous</Button>
      {pages.map(p=>(
        <button key={p} onClick={()=>setPage(p)} className={`h-9 min-w-9 px-3 rounded-md text-sm font-medium transition ${p===page?"bg-pink-600 text-white":"bg-white border border-zinc-200 text-zinc-700 hover:border-pink-300 hover:text-pink-700"}`}>{p}</button>
      ))}
      <Button variant="outline" size="sm" disabled={page===total} onClick={()=>setPage(page+1)} className="border-pink-200 text-pink-700 hover:bg-pink-50">Next</Button>
    </div>
  );
}

export default function V1Classic() {
  const [filters, setFilters] = useState({
    age:[18,60], price:[0,1000], neighborhoods:[], services:[],
    languages:[], ethnicities:[], hair:[], verifiedOnly:false, onlineOnly:false
  });
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(6);

  const filtered = useMemo(()=>{
    let list = MODELS.filter(m=>{
      if (m.age < filters.age[0] || m.age > filters.age[1]) return false;
      if (m.price < filters.price[0] || m.price > filters.price[1]) return false;
      if (filters.neighborhoods.length && !filters.neighborhoods.includes(m.neighborhood)) return false;
      if (filters.services.length && !filters.services.some(s=>m.services.includes(s))) return false;
      if (filters.languages.length && !filters.languages.some(s=>m.languages.includes(s))) return false;
      if (filters.ethnicities.length && !filters.ethnicities.includes(m.ethnicity)) return false;
      if (filters.hair.length && !filters.hair.includes(m.hair)) return false;
      if (filters.verifiedOnly && !m.verified) return false;
      if (filters.onlineOnly && !m.online) return false;
      return true;
    });
    if (sort==="price-asc") list = [...list].sort((a,b)=>a.price-b.price);
    if (sort==="price-desc") list = [...list].sort((a,b)=>b.price-a.price);
    if (sort==="rating") list = [...list].sort((a,b)=>b.rating-a.rating);
    return list;
  }, [filters, sort]);

  return (
    <div>
      <Header />
      <Breadcrumb />

      <div className="max-w-7xl mx-auto px-4 pb-6">
        <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-zinc-900">
              Female Escorts in <span className="text-pink-600">London</span>
            </h1>
            <p className="text-sm text-zinc-500 mt-1">{filtered.length} profiles found · Updated today</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">Sort by</span>
            <select value={sort} onChange={e=>setSort(e.target.value)} className="h-9 rounded-md border border-zinc-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300">
              <option value="recent">Most recent</option>
              <option value="rating">Best rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <Separator className="my-4"/>

        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar filters={filters} setFilters={setFilters}/>
          <main className="flex-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map(m=> <Card key={m.id} m={m}/>)}
            </div>
            <Pagination page={page} setPage={setPage} total={12}/>
          </main>
        </div>
      </div>

      <footer className="mt-10 bg-zinc-900 text-zinc-300">
        <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-6 text-sm">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-pink-600 to-rose-500 grid place-items-center text-white font-black">F</div>
              <span className="text-white font-black text-lg">FatalModels</span>
            </div>
            <p className="mt-3 text-zinc-400">The premier directory for verified independent models and companions worldwide.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Locations</h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li>London, UK</li><li>Paris, FR</li><li>Madrid, ES</li><li>Lisbon, PT</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li>About</li><li>Advertise with us</li><li>Safety guidelines</li><li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4"/> +44 20 0000 0000</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4"/> hello@fatalmodels.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 py-4 text-center text-xs text-zinc-500">
          © 2025 FatalModels Template. 18+ only. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
