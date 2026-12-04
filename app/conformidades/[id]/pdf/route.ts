import {tecnicoMovil} from "@/app/conformidades/sesion";
import {createSupabaseAdminClient} from "@/lib/supabase/admin";
import {PDFDocument,StandardFonts,rgb} from "pdf-lib";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 const t=await tecnicoMovil();if(!t)return new Response("Acceso no habilitado",{status:403});const {id}=await params;const db=createSupabaseAdminClient();const {data:c}=await db.from("conformidades_digitales").select("*").eq("id",id).eq("tecnico_id",t.id).single();if(!c)return new Response("No encontrado",{status:404});
 const pdf=await PDFDocument.create(),font=await pdf.embedFont(StandardFonts.Helvetica);let p=pdf.addPage([595,842]),y=790;
 const line=(s:string)=>{if(y<55){p=pdf.addPage([595,842]);y=790;}p.drawText(s,{x:45,y,size:11,font,color:rgb(.08,.15,.24)});y-=17;};
 const block=(s:string)=>{for(const raw of s.replace(/[^\x20-\x7e\xa0-\xff\n]/g," ").split("\n")){let row="";for(const word of raw.split(" ")){for(const ch of (row?" "+word:word)){if(font.widthOfTextAtSize(row+ch,11)>500){line(row);row="";}row+=ch;}}line(row);}};
 block("ENFRI.AR - Conformidad de servicio CD-"+c.numero);block(new Date(c.creado_at).toLocaleString("es-AR",{timeZone:"America/Argentina/Buenos_Aires"}));block("Cliente: "+c.cliente);block("Lugar: "+(c.lugar_nombre??"")+" | "+(c.lugar_direccion??""));
 for(const e of c.equipos)block("Inventario: "+e.inventario+" | "+e.detalle+" | "+e.direccion);
 block("Trabajos realizados: "+c.trabajos);block("Certificación y observaciones: "+c.certificacion);block("Declaro haber recibido los trabajos detallados y manifiesto mi conformidad con el servicio realizado.");block("Técnico: "+(c.tecnico_nombre??"")+" | DNI "+(c.tecnico_dni??"")+" | Matrícula "+(c.tecnico_matricula??""));if(c.firma_tecnico){if(y<200){p=pdf.addPage([595,842]);y=790;}const tech=await pdf.embedPng(c.firma_tecnico);p.drawImage(tech,{x:45,y:y-110,width:300,height:110});y-=130;}else block("Documento anterior sin firma técnica.");block("Responsable receptor: "+c.firmante+" | DNI "+c.dni+" | "+c.cargo);
 if(y<200){p=pdf.addPage([595,842]);y=790;}const img=await pdf.embedPng(c.firma);p.drawImage(img,{x:45,y:y-110,width:300,height:110});y-=130;block("Identificador: "+c.id);
 return new Response(new Uint8Array(await pdf.save()),{headers:{"Content-Type":"application/pdf","Content-Disposition":(new URL(_req.url).searchParams.get('vista')==='1'?'inline':'attachment')+'; filename="CD-'+c.numero+'.pdf"',"Cache-Control":"private, no-store"}});
}