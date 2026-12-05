import { requireAdminUser } from "@/lib/auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import Formulario from "./Formulario";
export const metadata = {title:"ENFRI.AR Conformidades",manifest:"/conformidades.webmanifest"};
export default async function Page(){
 await requireAdminUser();
 const db=await createSupabaseServerClient();
 const [c,t,h,l,tec]=await Promise.all([db.from("clientes").select("id,nombre,apellido,razon_social,direccion").eq("activo",true),db.from("trabajos_precios").select("id,nombre_corto,detalle").eq("activo",true),db.from("conformidades_digitales").select("id,numero,cliente,creado_at").order("numero",{ascending:false}).limit(100),db.from("cliente_lugares_trabajo").select("id,cliente_id,nombre,direccion").order("nombre"),db.from("tecnicos").select("id,nombre,apellido,numero_matricula").order("apellido")]);
 if(c.error||t.error||h.error||l.error||tec.error)return <p>No se pudieron cargar los datos. {c.error?.message||t.error?.message||h.error?.message||l.error?.message||tec.error?.message}</p>;
 return <><a href="/admin/conformidades-digitales/equipos" style={{display:"inline-block",padding:12,background:"#28734f",color:"white",borderRadius:8,margin:12}}>Historial de equipos</a><a href="/admin/conformidades-digitales/historial" style={{display:"inline-block",padding:12,background:"#155b91",color:"white",borderRadius:8,margin:12}}>Buscar certificados emitidos</a><Formulario clientes={c.data??[]} trabajos={t.data??[]} historial={h.data??[]} lugares={l.data??[]} tecnicos={tec.data??[]}/></>;
}