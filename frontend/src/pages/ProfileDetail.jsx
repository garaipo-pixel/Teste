import { useParams, Link } from "react-router-dom";
import { MODELS } from "../mock";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import {
  MapPin, Star, BadgeCheck, Crown, Heart, Phone, MessageCircle, ArrowLeft,
  Globe, Ruler, Eye, Sparkles
} from "lucide-react";

export default function ProfileDetail() {
  const { id } = useParams();
  const m = MODELS.find(x => String(x.id) === String(id)) || MODELS[0];

  return (
    <div className="bg-stone-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-stone-600 hover:text-pink-700">
          <ArrowLeft className="h-4 w-4"/> Back to listing
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mt-6">
          <div className="space-y-3">
            <div className="relative rounded-2xl overflow-hidden bg-stone-200 aspect-[3/4]">
              <img src={m.image} alt={m.name} className="w-full h-full object-cover"/>
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {m.premium && <Badge className="bg-amber-400 text-amber-950 border-0 gap-1"><Crown className="h-3 w-3"/>VIP</Badge>}
                {m.verified && <Badge className="bg-pink-600 text-white border-0 gap-1"><BadgeCheck className="h-3 w-3"/>Verified</Badge>}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {MODELS.slice(0,4).map(o=>(
                <div key={o.id} className="aspect-square rounded-lg overflow-hidden bg-stone-200">
                  <img src={o.image} alt="" className="w-full h-full object-cover hover:opacity-80 transition"/>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sm text-stone-500">
              {m.online && <span className="flex items-center gap-1 text-emerald-700"><span className="h-2 w-2 rounded-full bg-emerald-500"/>Available now</span>}
            </div>
            <h1 className="text-4xl font-black text-stone-900 mt-1">{m.name}, <span className="font-light text-stone-500">{m.age}</span></h1>
            <div className="flex items-center gap-1 text-stone-600 mt-1">
              <MapPin className="h-4 w-4"/> {m.neighborhood}, {m.city}, {m.country}
            </div>
            <div className="flex items-center gap-3 mt-2 text-sm">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400"/><strong>{m.rating}</strong> <span className="text-stone-500">({m.reviews} reviews)</span></span>
            </div>

            <div className="mt-5 p-4 bg-white rounded-xl border border-stone-200">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xs text-stone-500 uppercase tracking-widest">Rate</div>
                  <div className="text-3xl font-black text-pink-700">£{m.price}<span className="text-sm text-stone-400 font-normal"> /hour</span></div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="border-pink-200 text-pink-700 hover:bg-pink-50"><Heart className="h-4 w-4 mr-2"/>Save</Button>
                  <Button className="bg-pink-600 hover:bg-pink-700"><MessageCircle className="h-4 w-4 mr-2"/>Message</Button>
                  <Button className="bg-stone-900 hover:bg-stone-800"><Phone className="h-4 w-4 mr-2"/>Call</Button>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-bold text-stone-900 mb-2 flex items-center gap-2"><Sparkles className="h-4 w-4 text-pink-600"/>About</h3>
              <p className="text-stone-700 leading-relaxed">{m.bio}</p>
            </div>

            <Separator className="my-5"/>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2"><Ruler className="h-4 w-4 text-stone-400"/> Height: <strong>{m.height} cm</strong></div>
              <div className="flex items-center gap-2"><Eye className="h-4 w-4 text-stone-400"/> Eyes: <strong>{m.eyes}</strong></div>
              <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-amber-300 inline-block"/> Hair: <strong>{m.hair}</strong></div>
              <div className="flex items-center gap-2"><Globe className="h-4 w-4 text-stone-400"/> Languages: <strong>{m.languages.join(", ")}</strong></div>
              <div className="col-span-2">Ethnicity: <strong>{m.ethnicity}</strong></div>
            </div>

            <div className="mt-5">
              <h3 className="font-bold text-stone-900 mb-2">Services</h3>
              <div className="flex flex-wrap gap-2">
                {m.services.map(s=> <Badge key={s} variant="secondary" className="bg-pink-50 text-pink-700 hover:bg-pink-100">{s}</Badge>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
