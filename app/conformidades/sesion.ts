import "server-only";
import {cookies} from "next/headers";
import {createHmac,timingSafeEqual} from "node:crypto";
import {createSupabaseAdminClient} from "@/lib/supabase/admin";
const key="enfri_conformidades";
function sign(v:string){const secret=process.env.SUPABASE_SECRET_KEY;if(!secret)throw new Error("Configuración incompleta");return createHmac("sha256",secret).update("conformidades:"+v).digest("hex")}
export async function iniciar(m:string){m=m.trim().toUpperCase().replace(/[–—−]/g,"-").replace(/\s+/g,"");if(/^\d{6}$/.test(m))m="RNC-"+m;if(/^RNC\d{6}$/.test(m))m="RNC-"+m.slice(3);if(!/^[a-zA-Z0-9-]{1,40}$/.test(m))return false;const db=createSupabaseAdminClient();const {data,error}=await db.from("tecnicos").select("id").ilike("numero_matricula",m.trim()).eq("conformidades_habilitadas",true).maybeSingle();if(error){console.error("Conformidades login:",error.code,error.message);return "consulta" as const;}if(!data)return false;const v=data.id+"."+Date.now();(await cookies()).set(key,v+"."+sign(v),{httpOnly:true,secure:true,sameSite:"strict",path:"/conformidades",maxAge:60*60*24*30});return true}
export async function tecnicoMovil(){const raw=(await cookies()).get(key)?.value;if(!raw)return null;const [id,ts,sig]=raw.split(".");if(!id||!ts||!sig||!/^[a-f0-9]{64}$/.test(sig)||!Number.isFinite(Number(ts))||Date.now()-Number(ts)>2592000000)return null;if(!timingSafeEqual(Buffer.from(sig,"hex"),Buffer.from(sign(id+"."+ts),"hex")))return null;const {data}=await createSupabaseAdminClient().from("tecnicos").select("id,nombre,apellido,numero_matricula").eq("id",id).eq("conformidades_habilitadas",true).maybeSingle();return data}
export async function salir(){(await cookies()).set(key,"",{path:"/conformidades",maxAge:0})}
