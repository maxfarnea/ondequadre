import { FullSlug, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

// Banner di intestazione del sito: titolo grande centrato con sottotitolo,
// in testa alla colonna centrale su tutte le pagine (sostituisce il PageTitle
// della sidebar sinistra, che e' nascosta su mobile).
const HeaderBanner: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  const baseDir = resolveRelative(fileData.slug!, "/" as FullSlug)
  return (
    <div class={classNames(displayClass, "header-banner")}>
      <a href={baseDir} class="header-banner-link">
        <span class="header-banner-title">ONDE QUADRE</span>
        <span class="header-banner-sub">Diario da un laboratorio</span>
      </a>
    </div>
  )
}

HeaderBanner.css = `
.header-banner {
  width: 100%;
  text-align: center;
  margin: -0.3rem 0 1.5rem;
}

.header-banner-link {
  text-decoration: none;
}

.header-banner-link:hover {
  text-decoration: none;
}

.header-banner-title {
  display: block;
  font-family: var(--headerFont);
  font-weight: 700;
  font-size: 3.4rem;
  line-height: 1.15;
  color: var(--dark);
  letter-spacing: 0.04em;
}

.header-banner-link:hover .header-banner-title {
  color: var(--secondary);
}

.header-banner-sub {
  display: block;
  margin-top: 0.4rem;
  font-size: 1.3rem;
  font-style: italic;
  color: var(--gray);
}
`

export default (() => HeaderBanner) satisfies QuartzComponentConstructor
