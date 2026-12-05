import "server-only";
import {createSupabaseAdminClient} from "@/lib/supabase/admin";
export const inventarioNormal=(v:string)=>v.trim().toUpperCase();
export async function historialEquipos(cliente:string,inventario:string){
 const db=createSupabaseAdminClient(),items=[];const inv=inventarioNormal(inventario);
 for(let offset=0;;offset+=200){
 const {data,error}=await db.from("conformidades_digitales").select("id,numero,creado_at,cliente,lugar_nombre,tecnico_nombre,equipos,trabajos,certificacion").eq("cliente_id",cliente).order("numero",{ascending:false}).range(offset,offset+199);
 if(error)throw new Error("No se pudo consultar el historial");
 for(const c of data??[])for(const e of (Array.isArray(c.equipos)?c.equipos:[]))if(inventarioNormal(String(e.inventario??""))===inv)items.push({id:c.id,numero:c.numero,fecha:c.creado_at,cliente:c.cliente,lugar:c.lugar_nombre,tecnico:c.tecnico_nombre,trabajos:c.trabajos,certificacion:c.certificacion,detalle:String(e.detalle??""),marca:String(e.marca??""),modelo:String(e.modelo??""),capacidad:String(e.capacidad??""),refrigerante:String(e.refrigerante??""),serie:String(e.serie??""),reemplazo:!!e.reemplazo,motivo:String(e.motivo??"")});
 if(!data||data.length<200)break;
 }return items;
}
export function datosEquipo(f:FormData,direccion:string){const s=(k:string)=>String(f.get(k)??"").trim();return {inventario:inventarioNormal(s("inventario")),detalle:s("equipo"),direccion,marca:s("marca"),modelo:s("modelo"),capacidad:s("capacidad"),refrigerante:s("refrigerante"),serie:s("serie"),reemplazo:s("reemplazo")==="on",motivo:s("motivo")};}
