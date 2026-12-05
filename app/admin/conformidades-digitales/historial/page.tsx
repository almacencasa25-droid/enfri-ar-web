import {requireAdminUser} from "@/lib/auth/admin";
import {createSupabaseServerClient} from "@/lib/supabase/server";
export default async function Page({searchParams}:{searchParams:Promise<{q?:string;p?:string}>}){
 await requireAdminUser();const s=await searchParams;const q=typeof s.q==="string"?s.q.trim().slice(0,100):"";const page=Math.max(1,Math.min(100000,Math.floor(Number(s.p)||1)));const db=await createSupabaseServerClient();
 let query=db.from("conformidades_digitales").select("id,numero,cliente,lugar_nombre,tecnico_nombre,creado_at",{count:"exact"});
 if(/^id-\d+$/i.test(q)||/^\d+$/.test(q))query=query.eq("numero",Number(q.replace(/^id-/i,""))-99);else if(q)query=query.ilike("cliente","%"+q.replace(/[%_\\]/g,"")+"%");
 const {data,error,count}=await query.order("numero",{ascending:false}).range((page-1)*50,page*50-1);
 const link=(p:number)=>"/admin/conformidades-digitales/historial?q="+encodeURIComponent(q)+"&p="+p;
 return <main style={{maxWidth:1000,margin:"auto",padding:24,background:"#fff",color:"#15334b"}}><h1>Historial de certificados</h1><p><a href="/admin/conformidades-digitales">Volver a nueva conformidad</a></p><form method="get"><input name="q" defaultValue={q} placeholder="Cliente o ID-100" style={{padding:12,border:"1px solid #aab5c0",borderRadius:8}}/><button style={{padding:12,background:"#155b91",color:"white",borderRadius:8}}>Buscar</button></form><p>{error?"Error al consultar certificados":(count??0)+" certificados encontrados"}</p>{data?.map(c=><article key={c.id} style={{borderBottom:"1px solid #dce5ec",padding:12}}><a href={"/admin/conformidades-digitales/"+c.id}><strong>ID-{Number(c.numero)+99} · {c.cliente}</strong></a><p>{c.lugar_nombre} · {c.tecnico_nombre} · {new Date(c.creado_at).toLocaleDateString("es-AR",{timeZone:"America/Argentina/Buenos_Aires"})}</p></article>)}<p>{page>1&&<a href={link(page-1)}>Anterior </a>} {page*50<(count??0)&&<a href={link(page+1)}>Siguiente</a>}</p></main>
}
