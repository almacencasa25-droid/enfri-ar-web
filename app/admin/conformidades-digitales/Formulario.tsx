"use client";
import {useRef,useState} from "react";
import {guardar} from "./actions";
type C={id:string;nombre:string|null;apellido:string|null;razon_social:string|null;direccion:string|null};
type T={id:string;nombre_corto:string;detalle:string|null};
type H={id:string;numero:number;cliente:string;creado_at:string};
export default function Formulario({clientes,trabajos,historial}:{clientes:C[];trabajos:T[];historial:H[]}){
 const [q,Q]=useState(""),[id,I]=useState(""),[detalle,D]=useState(""),[msg,M]=useState(""),[busy,B]=useState(false),[signed,S]=useState(false),[saved,V]=useState("");
 const canvas=useRef<HTMLCanvasElement>(null),drawing=useRef(false);
 const nombre=(c:C)=>c.razon_social||[c.nombre,c.apellido].filter(Boolean).join(" ");
 const field={width:"100%",padding:12,background:"#eef2f5",color:"#152638",border:"1px solid #aab5c0",borderRadius:8,fontSize:16};
 const btn={padding:12,background:"#155b91",color:"white",border:0,borderRadius:8,fontSize:16};
 return <main style={{maxWidth:650,margin:"auto",padding:16,color:"#152638",background:"white"}}>
 <img src="/logo-enfri-ar.png" alt="ENFRI.AR" width="150"/><h1>Conformidades digitales</h1><p>Para instalar: menú de Chrome → Agregar a pantalla principal.</p>
 <form style={{display:"grid",gap:12}} onSubmit={async e=>{e.preventDefault();if(!signed||!id||busy||saved)return;const f=new FormData(e.currentTarget);f.set("cliente",id);f.set("firma",canvas.current!.toDataURL());B(true);try{const r=await guardar(f);if(r.error)M(r.error);else{V(r.id!);M("Guardada: CD-"+r.numero);}}catch{M("Error de conexión. Verificá el historial antes de reintentar.");}finally{B(false)}}}>
 <label>Buscar cliente<input style={field} value={q} onChange={e=>{Q(e.target.value);I("")}}/></label>
 <select style={field} required value={id} onChange={e=>I(e.target.value)}><option value="">Seleccionar cliente</option>{clientes.filter(c=>nombre(c).toLowerCase().includes(q.toLowerCase())).map(c=><option key={c.id} value={c.id}>{nombre(c)} — {c.direccion}</option>)}</select>
 <label>Inventario N°<input style={field} name="inventario" required/></label><label>Equipo: marca, modelo, capacidad y ubicación<textarea style={field} name="equipo" required/></label>
 <label>Agregar trabajo del listado<select style={field} value="" onChange={e=>{const t=trabajos.find(x=>x.id===e.target.value);if(t)D(v=>[v,t.nombre_corto,t.detalle].filter(Boolean).join("\n"))}}><option value="">Seleccionar trabajo</option>{trabajos.map(t=><option key={t.id} value={t.id}>{t.nombre_corto}</option>)}</select></label>
 <label>Trabajos realizados<textarea style={field} name="trabajos" required value={detalle} onChange={e=>D(e.target.value)}/></label>
 <label>Certificación, pruebas, estado y observaciones<textarea style={field} name="certificacion" required/></label>
 <label>Nombre y apellido de quien da conformidad<input style={field} name="firmante" required/></label><label>DNI<input style={field} name="dni" inputMode="numeric" pattern="[0-9]{7,8}" required/></label><label>Cargo o función<input style={field} name="cargo" required/></label>
 <label><input type="checkbox" name="acepto" required/> Declaro haber recibido los trabajos detallados y manifiesto mi conformidad con el servicio realizado.</label>
 <label>Firma manuscrita</label><canvas ref={canvas} width={600} height={220} style={{width:"100%",background:"#fff",border:"2px solid #8496a6",touchAction:"none"}} onPointerDown={e=>{const c=e.currentTarget,r=c.getBoundingClientRect(),x=c.getContext("2d")!;c.setPointerCapture(e.pointerId);drawing.current=true;x.beginPath();x.moveTo((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*220/r.height);x.lineWidth=3;x.lineCap="round";x.strokeStyle="#102030"}} onPointerMove={e=>{if(!drawing.current)return;const c=e.currentTarget,r=c.getBoundingClientRect(),x=c.getContext("2d")!;x.lineTo((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*220/r.height);x.stroke();S(true)}} onPointerUp={()=>drawing.current=false} onPointerCancel={()=>drawing.current=false}/>
 <button type="button" style={btn} onClick={()=>{canvas.current?.getContext("2d")?.clearRect(0,0,600,220);S(false)}}>Borrar firma</button><button style={btn} disabled={busy||!signed||!!saved}>{busy?"Guardando...":"Guardar conformidad"}</button><p role="status">{msg}</p>{saved&&<a href={"/admin/conformidades-digitales/"+saved}>Ver comprobante</a>}</form>
 <h2>Historial</h2>{historial.map(h=><p key={h.id}><a href={"/admin/conformidades-digitales/"+h.id}>CD-{h.numero} · {h.cliente} · {new Date(h.creado_at).toLocaleDateString("es-AR",{timeZone:"America/Argentina/Buenos_Aires"})}</a></p>)}</main>
}