"use client";
import {useEffect,useRef,useState} from "react";
const coordinates:Record<string,[number,number]> = {
 "Avellaneda":[-34.66,-58.37],"Bahía Blanca":[-38.72,-62.27],"Buenos Aires":[-34.60,-58.38],"Chubut":[-42.77,-65.04],"Concordia":[-31.39,-58.02],"Concepción del Uruguay":[-32.48,-58.24],"Córdoba":[-31.42,-64.19],"Delta":[-34.16,-58.96],"General Pacheco":[-34.46,-58.63],"Haedo":[-34.64,-58.59],"La Plata":[-34.92,-57.95],"La Rioja":[-29.41,-66.85],"Mar del Plata":[-38.00,-57.55],"Mendoza":[-32.89,-68.84],"Neuquén":[-38.93,-69.21],"Paraná":[-31.73,-60.53],"Rafaela":[-31.25,-61.49],"Reconquista":[-29.15,-59.65],"Resistencia":[-27.45,-59.05],"Río Grande":[-53.79,-67.70],"Rosario":[-32.95,-60.66],"San Francisco":[-31.43,-62.08],"San Nicolás":[-33.33,-60.22],"San Rafael":[-34.62,-68.33],"Santa Cruz":[-51.62,-69.22],"Santa Fe":[-31.63,-60.70],"Trenque Lauquen":[-35.97,-62.73],"Tucumán":[-26.82,-65.22],"Venado Tuerto":[-33.75,-61.97],"Villa María":[-32.41,-63.24]
};
const colors=["","#E5243B","#DDA63A","#4C9F38","#C5192D","#FF3A21","#26BDE2","#FCC30B","#A21942","#FD6925","#DD1367","#FD9D24","#BF8B2E","#3F7E44","#0A97D9","#56C02B","#00689D","#19486A"];
type P={id:number;regional:string;title:string;ods:number[]};
let loader:Promise<any>|undefined;
function loadLeaflet(){
 if(loader)return loader;
 loader=new Promise((resolve,reject)=>{
 const css=document.createElement("link");css.rel="stylesheet";css.href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css";document.head.append(css);
 const js=document.createElement("script");js.src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js";js.onload=()=>resolve((window as any).L);js.onerror=reject;document.head.append(js);
 });return loader;
}
export function GeographicMap<T extends P>({projects,selected,onSelect}:{projects:T[];selected:T;onSelect:(p:T)=>void}){
 const host=useRef<HTMLDivElement>(null),map=useRef<any>(null),layer=useRef<any>(null);const [lib,setLib]=useState<any>(null),[error,setError]=useState(false),[active,setActive]=useState("");
 useEffect(()=>{let live=true;loadLeaflet().then(l=>{if(live)setLib(l)}).catch(()=>{if(live)setError(true)});return()=>{live=false}},[]);
 useEffect(()=>{if(!lib||!host.current)return;const m=lib.map(host.current,{scrollWheelZoom:false,zoomControl:true}).fitBounds([[-55.5,-73.6],[-21.7,-53.5]],{padding:[25,25]});lib.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"}).addTo(m);map.current=m;layer.current=lib.layerGroup().addTo(m);return()=>{m.remove();map.current=null}},[lib]);
 useEffect(()=>{if(!lib||!layer.current)return;layer.current.clearLayers();const groups=new Map<string,T[]>();projects.forEach(p=>{const list=groups.get(p.regional)||[];list.push(p);groups.set(p.regional,list)});groups.forEach((list,name)=>{const coords=coordinates[name.replace(/^FR /,"")];if(!coords)return;const color=list.length===1?colors[list[0].ods[0]]:"#006b5b";const marker=lib.marker(coords,{icon:lib.divIcon({className:"",html:'<span style="display:grid;place-items:center;background:'+color+';color:white;border:3px solid white;border-radius:50%;width:36px;height:36px;font-weight:800;box-shadow:0 2px 6px #0005">'+list.length+'</span>',iconSize:[36,36],iconAnchor:[18,18]})}).addTo(layer.current);marker.bindTooltip(name+" · "+list.length+" iniciativas");marker.on("click",()=>{setActive(name);onSelect(list[0])})})},[lib,projects,onSelect]);
 const list=projects.filter(p=>p.regional===(active||selected?.regional));
 return <div className="relative h-[650px] w-full"><div ref={host} className="absolute inset-0 z-0" aria-label="Mapa interactivo de Argentina"/>{!lib&&<div className="absolute inset-0 grid place-items-center bg-[#dcefea] text-[#006b5b]">{error?"No se pudo cargar la cartografía. Consultá el listado de iniciativas.":"Cargando cartografía…"}</div>}<div className="absolute right-3 top-20 z-[500] max-h-[230px] w-[260px] overflow-auto rounded-xl bg-white p-3 shadow-lg"><p className="mb-2 font-bold text-sm">{active||selected?.regional} · {list.length} iniciativas</p>{list.map(p=><button key={p.id} onClick={()=>onSelect(p)} className="block w-full border-b p-2 text-left text-sm hover:bg-emerald-50">{p.title}</button>)}</div></div>
}
