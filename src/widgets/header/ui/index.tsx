import { ToogleTheme } from "@/features/toogle-theme/ui";
import { siteConfig } from "@/shared/config";
import { buttonStyles, Container, IconButton, Logo, MenuIcon } from "@/shared/ui";

export function Header() {
  return (
    <header id="top" className="relative z-30">
      <Container className="flex items-center justify-between gap-x-8 gap-y-4 py-5">
        <a
          href="#top"
          aria-label="Oleksandr Lobanov, back to top"
          className="inline-flex min-h-11 items-center rounded-lg no-underline"
        >
          <Logo />
        </a>

        <div className="flex items-center gap-2.5">
          <ToogleTheme />

          <a href={siteConfig.links.telegram} className={buttonStyles()}>
            Message me
          </a>

          <IconButton aria-label="Open Menu" aria-expanded={false} aria-controls="site-menu">
            <MenuIcon />
          </IconButton>
        </div>
      </Container>
    </header>
  )
}
