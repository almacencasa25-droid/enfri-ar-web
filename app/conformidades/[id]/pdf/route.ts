import {tecnicoMovil} from "@/app/conformidades/sesion";
import {createSupabaseAdminClient} from "@/lib/supabase/admin";
import {certificadoPDF} from "@/lib/conformidad-pdf";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 const t=await tecnicoMovil();if(!t)return new Response("Acceso no habilitado",{status:403});const {id}=await params;const db=createSupabaseAdminClient();const {data:c}=await db.from("conformidades_digitales").select("*").eq("id",id).eq("tecnico_id",t.id).single();if(!c)return new Response("No encontrado",{status:404});
 return new Response(await certificadoPDF(c),{headers:{"Content-Type":"application/pdf","Content-Disposition":(new URL(_req.url).searchParams.get('vista')==='1'?'inline':'attachment')+'; filename="ID-'+(Number(c.numero)+99)+'.pdf"',"Cache-Control":"private, no-store"}});
}