"use server";
import {requireAdminUser} from "@/lib/auth/admin";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {revalidatePath} from "next/cache";
export async function guardar(f:FormData){
 await requireAdminUser();
 const db=await createSupabaseServerClient();
 const s=(k:string)=>String(f.get(k)??"").trim();
 const {data:c,error}=await db.from("clientes").select("nombre,apellido,razon_social,direccion").eq("id",s("cliente")).eq("activo",true).single();
 if(error||!c)return {error:"Seleccioná un cliente válido."};
 if(!s("inventario")||!s("trabajos")||!s("certificacion")||!s("firmante")||!/^\d{7,8}$/.test(s("dni"))||!s("cargo")||!s("firma").startsWith("data:image/png;base64,")||s("firma").length>900000||s("acepto")!=="on")return {error:"Completá todos los campos y la firma."};
 const {data,error:e}=await db.from("conformidades_digitales").insert({cliente_id:s("cliente"),cliente:c.razon_social||[c.nombre,c.apellido].filter(Boolean).join(" "),equipos:[{inventario:s("inventario"),detalle:s("equipo"),direccion:c.direccion}],trabajos:s("trabajos"),certificacion:s("certificacion"),firmante:s("firmante"),dni:s("dni"),cargo:s("cargo"),firma:s("firma")}).select("id,numero").single();
 if(e||!data)return {error:e?.message||"No se guardó"};
 revalidatePath("/admin/conformidades-digitales");
 return {id:String(data.id),numero:String(data.numero)};
}