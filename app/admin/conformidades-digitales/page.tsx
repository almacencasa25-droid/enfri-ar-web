import { requireAdminUser } from "@/lib/auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import Formulario from "./Formulario";
export const metadata = {title:"ENFRI.AR Conformidades",manifest:"/conformidades.webmanifest"};
export default async function Page(){
 await requireAdminUser();
 const db=await createSupabaseServerClient();
 const [c,t,h]=await Promise.all([db.from("clientes").select("id,nombre,apellido,razon_social,direccion").eq("activo",true),db.from("trabajos_precios").select("id,nombre_corto,detalle").eq("activo",true),db.from("conformidades_digitales").select("id,numero,cliente,creado_at").order("numero",{ascending:false}).limit(100)]);
 if(c.error||t.error||h.error)return <p>No se pudieron cargar los datos. {c.error?.message||t.error?.message||h.error?.message}</p>;
 return <Formulario clientes={c.data??[]} trabajos={t.data??[]} historial={h.data??[]}/>;
}