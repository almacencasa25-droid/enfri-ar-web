"use server";
import {tecnicoMovil} from "./sesion";
import {createSupabaseAdminClient} from "@/lib/supabase/admin";

import {revalidatePath} from "next/cache";
export async function guardarMovil(f:FormData){
 const tecnico=await tecnicoMovil();
 if(!tecnico)return {error:"Acceso no habilitado"};
 const db=createSupabaseAdminClient();
 const s=(k:string)=>String(f.get(k)??"").trim();
 const {data:c,error}=await db.from("clientes").select("nombre,apellido,razon_social,direccion").eq("id",s("cliente")).eq("activo",true).single();
 if(error||!c)return {error:"Seleccioná un cliente válido."};
 if(!s("inventario")||!s("trabajos")||!s("certificacion")||!s("firmante")||!/^\d{7,8}$/.test(s("dni"))||!s("cargo")||!s("firma").startsWith("data:image/png;base64,")||s("firma").length>900000||s("acepto")!=="on")return {error:"Completá todos los campos y la firma."};
 const {data:t}=await db.from("tecnicos").select("id,nombre,apellido,dni,numero_matricula").eq("id",tecnico.id).eq("conformidades_habilitadas",true).single();
 if(!t||!s("firma_tecnico").startsWith("data:image/png;base64,")||s("firma_tecnico").length>900000||s("certifico")!=="on")return {error:"Seleccioná el técnico y completá su firma y certificación."};
 let lugar;
 if(s("lugar_id")){const r=await db.from("cliente_lugares_trabajo").select("*").eq("cliente_id",s("cliente")).eq("id",s("lugar_id")).single();lugar=r.data;}
 else if(s("lugar_nombre")){const v={cliente_id:s("cliente"),nombre:s("lugar_nombre"),direccion:s("lugar_direccion")};const r=await db.from("cliente_lugares_trabajo").select("*").match(v).maybeSingle();lugar=r.data;if(!lugar){const n=await db.from("cliente_lugares_trabajo").insert(v).select("*").single();lugar=n.data;}}
 if(!lugar)return {error:"Seleccioná o ingresá un lugar de trabajo válido."};
 const {data,error:e}=await db.from("conformidades_digitales").insert({creado_por:null,lugar_id:lugar.id,lugar_nombre:lugar.nombre,lugar_direccion:lugar.direccion,tecnico_id:t.id,tecnico_nombre:[t.nombre,t.apellido].filter(Boolean).join(" "),tecnico_dni:t.dni,tecnico_matricula:t.numero_matricula,firma_tecnico:s("firma_tecnico"),cliente_id:s("cliente"),cliente:c.razon_social||[c.nombre,c.apellido].filter(Boolean).join(" "),equipos:[{inventario:s("inventario"),detalle:s("equipo"),direccion:lugar.direccion}],trabajos:s("trabajos"),certificacion:s("certificacion"),firmante:s("firmante"),dni:s("dni"),cargo:s("cargo"),firma:s("firma")}).select("id,numero").single();
 if(e||!data)return {error:e?.message||"No se guardó"};
 revalidatePath("/admin/conformidades-digitales");
 return {id:String(data.id),numero:String(data.numero)};
}