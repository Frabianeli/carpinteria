import Heading from "./Headings"

interface PageHeaderProps {
    titulo: string,
    etiqueta: string,
    subtitulo: string
}

export const PageHeader = ({etiqueta, titulo, subtitulo}: PageHeaderProps) => {
  return (
    <header className="mx-auto w-full px-6 lg:px-16 py-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
          {etiqueta}
        </p>

        <Heading level={1} className="text-4xl font-semibold uppercase tracking-tight md:text-5xl">
          {titulo}
        </Heading>

        <p className="mt-3 text-sm text-gray-500/82">
           {subtitulo}
        </p>
    </header>
  )
}
