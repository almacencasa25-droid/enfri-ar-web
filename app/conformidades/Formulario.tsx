"use client";
import {useRef,useState} from "react";
import {guardarMovil as guardar} from "./actions";
type C={id:string;nombre:string|null;apellido:string|null;razon_social:string|null;direccion:string|null};
type T={id:string;nombre_corto:string;detalle:string|null};
type L={id:string;cliente_id:string;nombre:string;direccion:string};
type Tec={id:string;nombre:string|null;apellido:string|null;numero_matricula:string|null};
type H={id:string;numero:number;cliente:string;creado_at:string};
export default function Formulario({clientes,trabajos,historial,lugares,tecnicos}:{clientes:C[];trabajos:T[];historial:H[];lugares:L[];tecnicos:Tec[]}){
 const [q,Q]=useState(""),[id,I]=useState(""),[detalle,D]=useState(""),[msg,M]=useState(""),[busy,B]=useState(false),[signed,S]=useState(false),[saved,V]=useState("");
 const [lugar,SL]=useState(""),[firmaTec,ST]=useState(false);const ct=useRef<HTMLCanvasElement>(null),dt=useRef(false);
 const canvas=useRef<HTMLCanvasElement>(null),drawing=useRef(false);
 const clave="enfri-firma-"+tecnicos[0]?.id;
 const nombre=(c:C)=>c.razon_social||[c.nombre,c.apellido].filter(Boolean).join(" ");
 const normal=(v:string)=>v.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().trim();
 const coincidencias=clientes.filter(c=>normal([nombre(c),c.nombre,c.apellido,c.razon_social,c.direccion].filter(Boolean).join(" ")).includes(normal(q))).slice(0,30);
 const field={width:"100%",padding:12,background:"#eef2f5",color:"#152638",border:"1px solid #aab5c0",borderRadius:8,fontSize:16};
 const btn={padding:12,background:"#155b91",color:"white",border:0,borderRadius:8,fontSize:16};
 return <main style={{maxWidth:650,margin:"auto",padding:16,color:"#152638",background:"white"}}>
 <img src="/logo-enfri-ar.png" alt="ENFRI.AR" width="150"/><h1>Conformidades digitales</h1><p>Para instalar: menú de Chrome → Agregar a pantalla principal.</p>
 <form style={{display:"grid",gap:12}} onSubmit={async e=>{e.preventDefault();if(!signed||!firmaTec||!id||busy||saved)return;const f=new FormData(e.currentTarget);f.set("cliente",id);f.set("firma",canvas.current!.toDataURL());f.set("firma_tecnico",ct.current!.toDataURL());B(true);try{const r=await guardar(f);if(r.error)M(r.error);else{V(r.id!);M("Guardada: CD-"+r.numero);window.location.assign("/conformidades/"+r.id);}}catch{M("Error de conexión. Verificá el historial antes de reintentar.");}finally{B(false)}}}>
 <label>Buscar cliente<input style={field} placeholder="Nombre, razón social o dirección" value={q} onChange={e=>{Q(e.target.value);I("");SL("")}}/></label>
 {!id&&<div style={{maxHeight:240,overflowY:"auto",display:"grid",gap:5}}>{coincidencias.length?coincidencias.map(c=><button key={c.id} type="button" style={{...btn,background:"#e5edf4",color:"#15334b",textAlign:"left"}} onClick={()=>{I(c.id);Q(nombre(c));SL("")}}>{nombre(c)}{c.direccion?" — "+c.direccion:""}</button>):<p>No se encontraron clientes.</p>}</div>}
 {id&&<p style={{color:"#167345"}}>Cliente seleccionado: {nombre(clientes.find(c=>c.id===id)!)}</p>}
 <label>Lugar de trabajo<select style={field} name="lugar_id" value={lugar} onChange={e=>SL(e.target.value)}><option value="">Agregar nuevo lugar</option>{lugares.filter(l=>l.cliente_id===id).map(l=><option key={l.id} value={l.id}>{l.nombre} — {l.direccion}</option>)}</select></label>
 {!lugar&&<><label>Nombre del establecimiento<input style={field} name="lugar_nombre" required/></label><label>Dirección (opcional)<input style={field} name="lugar_direccion"/></label></>}
 <label>Inventario N°<input style={field} name="inventario" required/></label><label>Equipo: marca, modelo, capacidad y ubicación<textarea style={field} name="equipo" required/></label>
 <label>Agregar trabajo del listado<select style={field} value="" onChange={e=>{const t=trabajos.find(x=>x.id===e.target.value);if(t)D(v=>[v,t.nombre_corto,t.detalle].filter(Boolean).join("\n"))}}><option value="">Seleccionar trabajo</option>{trabajos.map(t=><option key={t.id} value={t.id}>{t.nombre_corto}</option>)}</select></label>
 <label>Trabajos realizados<textarea style={field} name="trabajos" required value={detalle} onChange={e=>D(e.target.value)}/></label>
 <label>Certificación, pruebas, estado y observaciones<textarea style={field} name="certificacion" required/></label>
 <label>Técnico interviniente<input style={field} readOnly value={tecnicos.map(t=>[t.nombre,t.apellido,t.numero_matricula].join(" ")).join("")}/></label>
 <label><input type="checkbox" name="certifico" required/> Certifico los trabajos y pruebas detallados.</label>
 <label>Firma del técnico</label><canvas ref={ct} width={600} height={220} style={{width:"100%",background:"#fff",border:"2px solid #8496a6",touchAction:"none"}} onPointerDown={e=>{const c=e.currentTarget,r=c.getBoundingClientRect(),x=c.getContext("2d")!;c.setPointerCapture(e.pointerId);dt.current=true;x.beginPath();x.moveTo((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*220/r.height);x.lineWidth=3;x.lineCap="round";x.strokeStyle="#102030"}} onPointerMove={e=>{if(!dt.current)return;const c=e.currentTarget,r=c.getBoundingClientRect(),x=c.getContext("2d")!;x.lineTo((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*220/r.height);x.stroke();ST(true)}} onPointerUp={()=>dt.current=false} onPointerCancel={()=>dt.current=false}/>
 <button type="button" style={btn} onClick={()=>{ct.current?.getContext("2d")?.clearRect(0,0,600,220);ST(false)}}>Borrar firma del técnico</button>
 <button type="button" style={btn} onClick={()=>{if(!firmaTec||!ct.current)return M("Firmá primero.");try{localStorage.setItem(clave,ct.current.toDataURL());M("Firma guardada en este dispositivo.");}catch{M("No se pudo guardar la firma.");}}}>Guardar mi firma en este celular</button>
 <button type="button" style={btn} onClick={()=>{const v=localStorage.getItem(clave);if(!v)return M("No hay firma guardada.");const img=new Image();img.onload=()=>{const c=ct.current;if(!c)return;const x=c.getContext("2d");x?.clearRect(0,0,600,220);x?.drawImage(img,0,0,600,220);ST(true);M("Firma recuperada. Confirmá la certificación de este servicio.");};img.src=v;}}>Usar mi firma guardada</button>
 <button type="button" style={btn} onClick={()=>{localStorage.removeItem(clave);ct.current?.getContext("2d")?.clearRect(0,0,600,220);ST(false);M("Firma guardada eliminada.");}}>Eliminar firma guardada</button>
 <label>Nombre y apellido de quien da conformidad<input style={field} name="firmante" required/></label><label>DNI<input style={field} name="dni" inputMode="numeric" pattern="[0-9]{7,8}" required/></label><label>Cargo o función<input style={field} name="cargo" required/></label>
 <label><input type="checkbox" name="acepto" required/> Declaro haber recibido los trabajos detallados y manifiesto mi conformidad con el servicio realizado.</label>
 <label>Firma manuscrita</label><canvas ref={canvas} width={600} height={220} style={{width:"100%",background:"#fff",border:"2px solid #8496a6",touchAction:"none"}} onPointerDown={e=>{const c=e.currentTarget,r=c.getBoundingClientRect(),x=c.getContext("2d")!;c.setPointerCapture(e.pointerId);drawing.current=true;x.beginPath();x.moveTo((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*220/r.height);x.lineWidth=3;x.lineCap="round";x.strokeStyle="#102030"}} onPointerMove={e=>{if(!drawing.current)return;const c=e.currentTarget,r=c.getBoundingClientRect(),x=c.getContext("2d")!;x.lineTo((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*220/r.height);x.stroke();S(true)}} onPointerUp={()=>drawing.current=false} onPointerCancel={()=>drawing.current=false}/>
 <button type="button" style={btn} onClick={()=>{canvas.current?.getContext("2d")?.clearRect(0,0,600,220);S(false)}}>Borrar firma</button><button style={btn} disabled={busy||!signed||!firmaTec||!!saved}>{busy?"Guardando...":"Guardar conformidad"}</button><p role="status">{msg}</p>{saved&&<a href={"/conformidades/"+saved}>Ver comprobante</a>}</form>
 <h2>Historial</h2>{historial.map(h=><p key={h.id}><a href={"/conformidades/"+h.id}>CD-{h.numero} · {h.cliente} · {new Date(h.creado_at).toLocaleDateString("es-AR",{timeZone:"America/Argentina/Buenos_Aires"})}</a></p>)}</main>
}