import {PDFDocument,StandardFonts,rgb} from "pdf-lib";
import {readFile} from "node:fs/promises";
import path from "node:path";
type Cert={numero:number;id:string;creado_at:string;cliente:string;lugar_nombre?:string;lugar_direccion?:string;equipos:{inventario:string;detalle:string;direccion?:string}[];trabajos:string;certificacion:string;tecnico_nombre?:string;tecnico_dni?:string;tecnico_matricula?:string;firma_tecnico?:string;firmante:string;dni:string;cargo:string;firma:string};
export async function certificadoPDF(c:Cert){
 const pdf=await PDFDocument.create(),font=await pdf.embedFont(StandardFonts.Helvetica),bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 const navy=rgb(.07,.20,.34),blue=rgb(.05,.40,.65),gray=rgb(.30,.36,.42),light=rgb(.92,.95,.97),white=rgb(1,1,1);
 const clean=(s:unknown)=>String(s??"").replace(/[^\x20-\x7e\xa0-\xff\n]/g," ");
 let logo: Awaited<ReturnType<typeof pdf.embedPng>> | undefined;try{logo=await pdf.embedPng(await readFile(path.join(process.cwd(),"public","logo-enfri-ar.png")));}catch{}
 let p=pdf.addPage([595,842]),y=0;
 const txt=(s:unknown,x:number,yy:number,size=10,b=false,color=navy)=>p.drawText(clean(s),{x,y:yy,size,font:b?bold:font,color});
 const wrap=(s:unknown,w:number,size=10,b=false)=>{const rows:string[]=[];const f=b?bold:font;for(const raw of clean(s).split("\n")){let row="";for(let word of raw.split(/\s+/)){if(!word)continue;if(row&&f.widthOfTextAtSize(row+" "+word,size)>w){rows.push(row);row="";}while(f.widthOfTextAtSize(word,size)>w){let i=1;while(i<word.length&&f.widthOfTextAtSize(word.slice(0,i+1),size)<=w)i++;rows.push(word.slice(0,i));word=word.slice(i);}row+=(row?" ":"")+word;}rows.push(row);}return rows;};
 const header=()=>{p.drawRectangle({x:18,y:14,width:559,height:810,borderColor:blue,borderWidth:.7});p.drawRectangle({x:0,y:831,width:595,height:11,color:blue});if(logo){const k=Math.min(145/logo.width,52/logo.height);p.drawImage(logo,{x:36,y:765,width:logo.width*k,height:logo.height*k});}else txt("ENFRI.AR",36,790,24,true);txt("CERTIFICADO DE INTERVENCIÓN TÉCNICA",36,739,17,true);txt("Conformidad de servicio | Climatización y refrigeración",36,721,10,false,gray);p.drawRectangle({x:410,y:760,width:149,height:51,color:navy});txt("CERTIFICADO",422,794,9,true,white);txt("CD-"+c.numero,422,774,17,true,white);txt(new Date(c.creado_at).toLocaleDateString("es-AR",{timeZone:"America/Argentina/Buenos_Aires",day:"2-digit",month:"2-digit",year:"numeric"}),455,722,10);p.drawLine({start:{x:36,y:710},end:{x:559,y:710},color:blue,thickness:1});y=695;};
 const next=()=>{p=pdf.addPage([595,842]);header();};header();
 const ensure=(h:number)=>{if(y-h<65)next();};
 const section=(s:string)=>{ensure(45);p.drawRectangle({x:36,y:y-20,width:523,height:20,color:light});p.drawRectangle({x:36,y:y-20,width:4,height:20,color:blue});txt(s,46,y-14,10,true);y-=34;};
 const block=(s:unknown)=>{for(const r of wrap(s,503)){ensure(15);txt(r,46,y);y-=14;}y-=7;};
 block("ENFRI.AR deja constancia de la intervención técnica sobre los equipos individualizados en este certificado, según los trabajos y verificaciones consignados a continuación.");
 section("01  CLIENTE Y LUGAR DE TRABAJO");block("Cliente: "+c.cliente+"\nEstablecimiento: "+(c.lugar_nombre||"-")+(c.lugar_direccion?" | "+c.lugar_direccion:""));
 section("02  IDENTIFICACIÓN DEL EQUIPO");for(const e of c.equipos)block("Inventario N° "+e.inventario+" | "+e.detalle+(e.direccion?" | "+e.direccion:""));
 section("03  TRABAJOS REALIZADOS");block(c.trabajos);
 section("04  CERTIFICACIÓN Y OBSERVACIONES");block(c.certificacion);
 section("05  DECLARACIONES Y CONFORMIDAD");block("Responsabilidad técnica: el técnico interviniente certifica haber ejecutado los trabajos detallados y declara las condiciones de funcionamiento consignadas al finalizar la intervención.");block("Recepción del servicio: el responsable receptor deja constancia de su conformidad con los trabajos detallados, sin perjuicio de los derechos y garantías que legalmente correspondan.");block("Respaldo documental: la emisión de esta constancia puede consultarse ante ENFRI.AR mediante su identificador único.");
 const cols=[{x:36,title:"TÉCNICO INTERVINIENTE",name:c.tecnico_nombre,detail:"DNI "+(c.tecnico_dni||"-"),extra:"Matrícula "+(c.tecnico_matricula||"-"),sig:c.firma_tecnico},{x:302,title:"RESPONSABLE RECEPTOR",name:c.firmante,detail:"DNI "+c.dni,extra:c.cargo,sig:c.firma}];
 const rows=cols.map(a=>[...wrap(a.name,237,10,true),...wrap(a.detail,237,9),...wrap(a.extra,237,9)]);const h=100+Math.max(...rows.map(r=>r.length))*12;ensure(h+8);
 for(let i=0;i<cols.length;i++){const a=cols[i];p.drawRectangle({x:a.x,y:y-h,width:257,height:h,borderColor:rgb(.76,.82,.87),borderWidth:1});txt(a.title,a.x+10,y-15,9,true,blue);if(a.sig){try{const img=await pdf.embedPng(a.sig);const k=Math.min(145/img.width,49/img.height);p.drawImage(img,{x:a.x+(257-img.width*k)/2,y:y-72+(49-img.height*k)/2,width:img.width*k,height:img.height*k});}catch{txt("Firma no disponible",a.x+10,y-55,9);}}else txt("Sin firma registrada",a.x+10,y-55,9);p.drawLine({start:{x:a.x+15,y:y-77},end:{x:a.x+242,y:y-77},color:gray,thickness:.6});let yy=y-91;for(const r of rows[i]){txt(r,a.x+10,yy,9);yy-=12;}}
 const pages=pdf.getPages();for(let i=0;i<pages.length;i++){p=pages[i];p.drawLine({start:{x:36,y:49},end:{x:559,y:49},color:blue,thickness:1});txt("ENFRI.AR  |  www.enfriar.com.ar",36,35,9,true);txt("Página "+(i+1)+" / "+pages.length,485,35,9);txt("ID: "+c.id,36,22,7,false,gray);txt("Documento no válido como factura",405,22,7,false,gray);}
 return new Uint8Array(await pdf.save());
}