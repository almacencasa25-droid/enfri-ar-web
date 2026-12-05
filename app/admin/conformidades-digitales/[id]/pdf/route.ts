import {requireAdminUser} from "@/lib/auth/admin";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {certificadoPDF} from "@/lib/conformidad-pdf";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 await requireAdminUser();const {id}=await params;const db=await createSupabaseServerClient();const {data:c}=await db.from("conformidades_digitales").select("*").eq("id",id).single();if(!c)return new Response("No encontrado",{status:404});
 return new Response(await certificadoPDF(c),{headers:{"Content-Type":"application/pdf","Content-Disposition":(new URL(_req.url).searchParams.get('vista')==='1'?'inline':'attachment')+'; filename="ID-'+(Number(c.numero)+99)+'.pdf"',"Cache-Control":"private, no-store"}});
}