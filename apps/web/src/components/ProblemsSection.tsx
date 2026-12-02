const problems = [
  {
    code: "// 01",
    title: "Consultas que se enfrían",
    description:
      "Mensajes por WhatsApp o web que tardan horas en responderse y ventas que se pierden, sobre todo fuera de horario.",
  },
  {
    code: "// 02",
    title: "Carga manual duplicada",
    description:
      "Tu equipo copia a mano todos los días desde PDFs, mails o chats hacia planillas o el sistema de gestión, con errores y pérdida de tiempo.",
  },
  {
    code: "// 03",
    title: "Presupuestos sin seguimiento",
    description:
      "Se cotiza bien, pero nadie retoma a tiempo porque no hay recordatorios ni un seguimiento ordenado de lo que quedó abierto.",
  },
  {
    code: "// 04",
    title: "Datos dispersos para decidir",
    description:
      "Para ver ventas, stock o estado de pedidos tenés que pedir reportes manuales y cruzar datos de distintos lugares.",
  },
];

const existingTools = [
  "WhatsApp Business",
  "Google Sheets / Excel",
  "Gmail",
  "Tango / Colppy / Xubio",
  "ARCA / AFIP",
  "Mercado Pago",
  "Odoo",
  "Tiendanube",
  "Mercado Libre",
  "ERP / Sistemas propios",
  "Facturación / Stock",
];

export function ProblemsSection() {
  return (
    <section
      id="problemas"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-[13px] font-medium text-locro-accent">
          {"// 01 el problema hoy"}
        </p>
        <h2 className="mt-3 font-display text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-locro-ink sm:text-[36px]">
          Dónde hoy se te escapan horas y ventas
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-locro-ink-muted">
          No hace falta cambiar todo tu negocio para ordenar la operación.
          Atacamos los cuellos de botella concretos que hoy frenan a tu equipo.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((problem) => (
          <article
            key={problem.code}
            className="bento-card bento-card-interactive flex flex-col justify-between p-6"
          >
            <div>
              <span className="font-mono text-[12px] font-medium text-locro-accent">
                {problem.code}
              </span>
              <h3 className="mt-3 text-balance font-display text-[20px] leading-[1.25] font-semibold tracking-[-0.015em] text-locro-ink sm:min-h-[2.5em]">
                {problem.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-locro-ink-muted">
                {problem.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="bento-card mt-5 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
        <span className="shrink-0 font-mono text-[13px] font-medium text-locro-ink">
          Nos montamos sobre lo que ya usás:
        </span>
        <div className="flex flex-wrap gap-2">
          {existingTools.map((tool) => (
            <span
              key={tool}
              className="rounded-[8px] border border-locro-border bg-locro-bg px-3 py-1 font-mono text-[12px] text-locro-ink-muted"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
