import AlertaVencimientoDominio from "@/components/alerta-vencimiento-dominio"
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  ExternalLink,
  FileText,
  GraduationCap,
  Images,
  LogOut,
  Settings,
  ShieldCheck,
} from "lucide-react";

import { logoutAdmin } from "@/app/admin/actions";
import { requireAdminUser } from "@/lib/auth/admin";

export const metadata = {
  title: "Panel Administrador",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const adminUser = await requireAdminUser();

  const cardStyle = {
    border: "2px solid #9bb2bd",
    borderRadius: "18px",
    background: "#eaf3f7",
    boxShadow: "0 9px 24px rgba(18, 54, 72, 0.15)",
    backdropFilter: "blur(12px)",
  };

  const actionLinkStyle = {
    minHeight: "42px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    marginTop: "18px",
    padding: "9px 14px",
    borderRadius: "10px",
    background: "var(--foreground)",
    color: "#ffffff",
    fontSize: "0.88rem",
    fontWeight: 800,
    textDecoration: "none",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "32px 18px 48px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <Suspense fallback={<p>Consultando vencimiento del dominio…</p>}><AvisoDominio /></Suspense>
        <header
          style={{
            ...cardStyle,
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "18px",
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 6px",
                  color: "var(--brand-blue)",
                  fontSize: "0.78rem",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Enfri.Ar Refrigeración
              </p>

              <h1
                style={{
                  margin: 0,
                  color: "var(--foreground)",
                  fontSize: "clamp(1.8rem, 5vw, 2.6rem)",
                  lineHeight: 1.1,
                }}
              >
                Panel Administrador
              </h1>

              <p
                style={{
                  margin: "10px 0 0",
                  color: "var(--muted)",
                  lineHeight: 1.55,
                }}
              >
                Administración interna del sitio web de Enfri.Ar.
              </p>
            </div>

            <form action={logoutAdmin}>
              <button
                type="submit"
                style={{
                  minHeight: "44px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "10px 16px",
                  border: "1px solid rgba(38, 40, 42, 0.16)",
                  borderRadius: "11px",
                  background: "var(--foreground)",
                  color: "#ffffff",
                  font: "inherit",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                <LogOut size={17} aria-hidden="true" />
                Cerrar sesión
              </button>
            </form>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "20px",
              paddingTop: "18px",
              borderTop: "1px solid rgba(38, 40, 42, 0.1)",
              color: "var(--muted)",
              fontSize: "0.9rem",
              lineHeight: 1.5,
            }}
          >
            <ShieldCheck
              size={18}
              aria-hidden="true"
              style={{
                flexShrink: 0,
                color: "var(--brand-blue-light)",
              }}
            />

            <span>
              Sesión administrativa verificada
              {adminUser.email ? (
                <>
                  {" "}
                  · <strong>{adminUser.email}</strong>
                </>
              ) : null}
            </span>
          </div>
        </header>

        <section
          aria-labelledby="admin-tools-title"
          style={{
            marginTop: "24px",
          }}
        >
          <div
            style={{
              marginBottom: "16px",
            }}
          >
            <p
              style={{
                margin: "0 0 5px",
                color: "var(--brand-blue)",
                fontSize: "0.76rem",
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Administración
            </p>

            <h2
              id="admin-tools-title"
              style={{
                margin: 0,
                color: "var(--foreground)",
                fontSize: "clamp(1.35rem, 4vw, 1.8rem)",
              }}
            >
              Herramientas del sitio
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "16px",
            }}
          >
            <article style={{...cardStyle,padding:"22px",border:"2px solid #0c9298",background:"linear-gradient(145deg,#ddf8f6,#ffffff)"}}>
              <div style={{fontSize:30,marginBottom:12}}>📐</div>
              <h3 style={{margin:"0 0 8px",color:"#0e4655",fontSize:"1.15rem"}}>Planos de instalación</h3>
              <p style={{margin:0,color:"#345b65",lineHeight:1.6}}>Editor de paredes y cañerías, vista frontal y superior, impresión PDF A4.</p>
              <Link href="/admin/planos" style={{...actionLinkStyle,background:"#087d86",color:"#fff"}}>Abrir planos <ArrowRight size={16} aria-hidden="true" /></Link>
            </article>

            <article
              style={{
                ...cardStyle,
                padding: "22px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "16px",
                  borderRadius: "12px",
                  background: "rgba(47, 143, 134, 0.11)",
                  color: "var(--brand-blue-light)",
                }}
              >
                <ClipboardList size={22} aria-hidden="true" />
              </div>

              <h3
                style={{
                  margin: "0 0 8px",
                  color: "var(--foreground)",
                  fontSize: "1.12rem",
                }}
              >
                Consultas recibidas
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "var(--muted)",
                  lineHeight: 1.6,
                }}
              >
                Revisá las consultas enviadas desde el formulario
                público y administrá el estado de cada solicitud.
              </p>

              <Link
                href="/admin/consultas"
                style={actionLinkStyle}
              >
                Abrir consultas
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            <article
              style={{
                ...cardStyle,
                padding: "22px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "16px",
                  borderRadius: "12px",
                  background: "rgba(216, 148, 40, 0.12)",
                  color: "var(--brand-orange)",
                }}
              >
                <Settings size={22} aria-hidden="true" />
              </div>

              <h3
                style={{
                  margin: "0 0 8px",
                  color: "var(--foreground)",
                  fontSize: "1.12rem",
                }}
              >
                Configuración del sitio
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "var(--muted)",
                  lineHeight: 1.6,
                }}
              >
                Modificá WhatsApp, teléfono, correo, web,
                dirección y otros datos públicos sin tocar código.
              </p>

              <Link
                href="/admin/configuracion"
                style={actionLinkStyle}
              >
                Abrir configuración
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            <article
              style={{
                ...cardStyle,
                padding: "22px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "16px",
                  borderRadius: "12px",
                  background: "rgba(23, 109, 162, 0.10)",
                  color: "var(--brand-blue)",
                }}
              >
                <FileText size={22} aria-hidden="true" />
              </div>

              <h3
                style={{
                  margin: "0 0 8px",
                  color: "var(--foreground)",
                  fontSize: "1.12rem",
                }}
              >
                Presupuestos y trabajos
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "var(--muted)",
                  lineHeight: 1.6,
                }}
              >
                Gestioná presupuestos, Órdenes de Trabajo,
                conformidades, documentos y equipo técnico
                desde un mismo módulo.
              </p>

              <Link
                href="/admin/presupuestos"
                style={actionLinkStyle}
              >
                Abrir presupuestos
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            <article
              style={{
                ...cardStyle,
                padding: "22px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "16px",
                  borderRadius: "12px",
                  background: "rgba(11, 127, 139, 0.12)",
                  color: "#0b7f8b",
                }}
              >
                <GraduationCap size={22} aria-hidden="true" />
              </div>

              <h3
                style={{
                  margin: "0 0 8px",
                  color: "var(--foreground)",
                  fontSize: "1.12rem",
                }}
              >
                Evaluaciones
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "var(--muted)",
                  lineHeight: 1.6,
                }}
              >
                Ingresá al panel de Enfri.Ar Cursos para administrar
                sedes, alumnos, evaluaciones intermedias y finales.
              </p>

              <Link
                href="/admin/evaluaciones"
                style={actionLinkStyle}
              >
                Abrir evaluaciones
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            <article
              style={{
                ...cardStyle,
                padding: "22px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "16px",
                  borderRadius: "12px",
                  background: "rgba(51, 105, 167, 0.11)",
                  color: "#285887",
                }}
              >
                <Images size={22} aria-hidden="true" />
              </div>

              <h3
                style={{
                  margin: "0 0 8px",
                  color: "var(--foreground)",
                  fontSize: "1.12rem",
                }}
              >
                Galería de trabajos
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "var(--muted)",
                  lineHeight: 1.6,
                }}
              >
                Subí fotos reales de trabajos, cambiá su orden,
                ocultalas o eliminálas desde el Administrador.
              </p>

              <Link
                href="/admin/galeria"
                style={actionLinkStyle}
              >
                Abrir galería
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>

        <footer
          style={{
            ...cardStyle,
            marginTop: "20px",
            padding: "18px 22px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "var(--muted)",
              fontSize: "0.9rem",
            }}
          >
            Área privada · Enfri.Ar Refrigeración
          </p>

          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              color: "var(--foreground)",
              fontSize: "0.9rem",
              fontWeight: 800,
              textDecoration: "none",
            }}
          >
            Ver sitio público
            <ExternalLink size={15} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </main>
  );
}

type EventoDominio = { eventAction?: string; eventDate?: string }
function fechaDominio(valor: unknown): string | null {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}(?:T|$)/.test(valor)) return null
  const dia = valor.slice(0, 10)
  const fecha = new Date(dia + "T00:00:00Z")
  return Number.isFinite(fecha.getTime()) && fecha.toISOString().slice(0, 10) === dia ? dia : null
}
function mostrarFechaDominio(fecha: string | null) {
  return fecha ? fecha.split("-").reverse().join("/") : "Sin confirmar"
}
async function consultarRenovacionDominio(): Promise<{fecha:string|null}> {
  "use server"
  await requireAdminUser()
  const dominio = "enfriar.com.ar"
  try {
    const respuesta = await fetch("https://rdap.nic.ar/domain/" + dominio,{
      headers:{Accept:"application/rdap+json, application/json","Cache-Control":"no-cache"},
      cache:"no-store",
      signal:AbortSignal.timeout(8000)
    })
    if(!respuesta.ok)return {fecha:null}
    const datos=await respuesta.json()
    if(typeof datos.ldhName!=="string"||datos.ldhName.toLowerCase().replace(/\.$/,"")!==dominio||!Array.isArray(datos.events))return {fecha:null}
    const eventos=datos.events as EventoDominio[]
    return {fecha:fechaDominio(eventos.find(e=>e.eventAction==="expiration")?.eventDate)}
  } catch {return {fecha:null}}
}

async function AvisoDominio() {
  const dominio = "enfriar.com.ar"
  const referenciaAnterior: string | null = null
  let registro: string | null = null
  let vencimiento: string | null = null
  try {
    const respuesta = await fetch("https://rdap.nic.ar/domain/" + dominio, {
      headers: { Accept: "application/rdap+json, application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    })
    if (respuesta.ok) {
      const datos = await respuesta.json()
      if (typeof datos.ldhName === "string" && datos.ldhName.toLowerCase().replace(/\.$/, "") === dominio && Array.isArray(datos.events)) {
        const eventos = datos.events as EventoDominio[]
        registro = fechaDominio(eventos.find(e => e.eventAction === "registration")?.eventDate)
        vencimiento = fechaDominio(eventos.find(e => e.eventAction === "expiration")?.eventDate)
      }
    }
  } catch { /* No bloquear el administrador si NIC no responde. */ }
  const oficial = vencimiento !== null
  const fecha = vencimiento ?? referenciaAnterior
  const hoy = new Intl.DateTimeFormat("sv-SE", {timeZone:"America/Argentina/Buenos_Aires",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())
  const dias = fecha ? Math.round((Date.parse(fecha + "T00:00:00Z") - Date.parse(hoy + "T00:00:00Z")) / 86400000) : null
  // Mantener el administrador despejado cuando el vencimiento oficial no es próximo.
  if (oficial && dias !== null && dias > 20) {
    return <div role="status" aria-label="Vencimiento del dominio" style={{display:"flex",justifyContent:"center",alignItems:"center",gap:6,margin:"6px auto",maxWidth:"1100px",padding:"5px 10px",borderRadius:8,background:"#f0fdf4",color:"#166534",fontSize:13,fontWeight:700,lineHeight:1.35}}>NIC Argentina · Faltan {dias} días</div>
  }
  const urgente = dias !== null && dias <= 7
  const cercano = dias !== null && dias <= 20
  const anticipado = dias !== null && dias <= 60
  const color = urgente ? "#991b1b" : !oficial ? "#92400e" : cercano ? "#9a3412" : anticipado ? "#92400e" : "#166534"
  const fondo = urgente ? "#fef2f2" : !oficial ? "#fffbeb" : cercano ? "#fff7ed" : anticipado ? "#fffbeb" : "#f0fdf4"
  const estado = !oficial ? "Vencimiento pendiente de confirmar en NIC Argentina" : dias === null ? "Sin fecha" : dias < 0 ? "Dominio vencido según el registro" : dias === 0 ? "VENCE HOY" : urgente ? "RENOVAR CON URGENCIA" : dias <= 15 ? "IMPORTANTE: renovar antes del vencimiento" : cercano ? "Ya podés renovar el dominio" : anticipado ? "Próximo a entrar en período de renovación" : "Dominio: vencimiento controlado"
  return (
    <section aria-label="Control de vencimiento del dominio" style={{margin:"12px auto 20px",maxWidth:"1100px",width:"100%",boxSizing:"border-box",border:"1px solid "+color,borderLeft:"5px solid "+color,borderRadius:12,padding:"14px 16px",background:fondo,color:"#172033",fontSize:"14px",lineHeight:1.5}}>
      <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12}}>
        <div>
          <strong style={{color,fontSize:16}}>{estado}</strong>
          <div style={{fontWeight:700}}>{dominio} · NIC Argentina</div>
          <div>Registro: {mostrarFechaDominio(registro)} · {oficial ? "Vencimiento informado por NIC" : "Vencimiento de referencia (no verificado)"}: <strong>{mostrarFechaDominio(fecha)}</strong></div>
          {dias !== null && <div style={{color,fontWeight:700}}>{!oficial ? "Estimación: " : ""}{dias < 0 ? "Vencido hace "+Math.abs(dias)+" días" : dias === 0 ? "Vence hoy" : "Faltan "+dias+" días"}</div>}
        </div>
        <a href="https://tramitesadistancia.gob.ar/" target="_blank" rel="noopener noreferrer" style={{display:"inline-block",padding:"10px 14px",borderRadius:8,background:color,color:"#fff",fontWeight:700,textDecoration:"none"}}>Consultar / renovar en TAD</a>
      </div>
      <p style={{margin:"8px 0 0",fontSize:12}}>{oficial ? "Consulta automática a RDAP de NIC Argentina al ingresar al panel. Confirmá el estado del trámite en TAD." : "No se pudo obtener la fecha oficial de vencimiento. Verificala en TAD; no se presupone que el dominio esté vigente."} Renovación habilitada desde 30 días antes del vencimiento. El aviso no realiza pagos automáticos.</p>
      <AlertaVencimientoDominio dominio={dominio} fecha={mostrarFechaDominio(fecha)} dias={dias} oficial={oficial} consultarAction={consultarRenovacionDominio}/>
    </section>
  )
}
