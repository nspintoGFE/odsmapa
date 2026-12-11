import { NextResponse } from "next/server";
import { z } from "zod";
export const dynamic = "force-dynamic";
const schema=z.object({title:z.string().trim().min(5).max(500),regional:z.string().min(3).max(80),province:z.string().min(2).max(60),city:z.string().min(2).max(60),lead:z.string().trim().min(3).max(120),email:z.string().email().max(160),description:z.string().trim().min(15).max(360),ods:z.array(z.number().int().min(1).max(17)).min(1).max(17),x:z.number().min(0).max(100),y:z.number().min(0).max(100)});
const fields="id,title,regional,province,city,lead,description,ods,x,y,status";
async function db(method:string,body?:unknown){
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)throw new Error("Base de datos no configurada.");
 const res=await fetch(url.replace(/\/$/,"")+"/rest/v1/projects?select="+fields+(method==="GET"?"&order=id.desc":""),{method,headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"return=representation"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 if(!res.ok){if(res.status===401||res.status===403)throw new Error("Supabase rechazó las credenciales o permisos. Revisá la configuración en Vercel.");if(res.status===404)throw new Error("No se encontró la tabla projects en Supabase. Revisá la instalación SQL.");throw new Error("Supabase no pudo procesar la solicitud. Intentá nuevamente.");}
 return await res.json() as Record<string, unknown>[];
}
export async function GET(){try{return NextResponse.json(await db("GET"))}catch{return NextResponse.json({error:"Base de datos no disponible."},{status:503})}}
export async function POST(request:Request){
 try {
 const parsed=schema.safeParse(await request.json());
 if(!parsed.success){const labels:Record<string,string>={title:"Título (5 a 500 caracteres)",lead:"Responsable (3 a 120 caracteres)",description:"Descripción (15 a 360 caracteres)",email:"Correo electrónico válido",regional:"Facultad Regional",ods:"Al menos un ODS válido"};return NextResponse.json({error:"Revisá: "+[...new Set(parsed.error.issues.map(i=>labels[String(i.path[0])]||String(i.path[0])))].join("; ")},{status:400});}
 const {email,...value}=parsed.data;
 const [row]=await db("POST",{...value,contact_email:email,status:"pending"});
 return NextResponse.json(row,{status:201});
 }catch(error){return NextResponse.json({error:error instanceof Error && ["Base de datos no configurada.","Supabase rechazó las credenciales o permisos. Revisá la configuración en Vercel.","No se encontró la tabla projects en Supabase. Revisá la instalación SQL.","Supabase no pudo procesar la solicitud. Intentá nuevamente."].includes(error.message)?error.message:"No se pudo guardar. Verificá la conexión a Supabase."},{status:503})}
}
