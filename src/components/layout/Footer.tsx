import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { brand, services } from "@/data/brand";
import logo from "@/assets/hash-media-logo.webp.asset.json";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-border bg-background">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img src={logo.url} alt="Hash Media" className="h-11 w-auto brightness-0" width={133} height={44} loading="lazy" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">Turning clicks into customers through SEO, ad campaigns, brand outreach and performance marketing.</p>
            <Link to="/contact" className="btn-pill mt-6">Start a conversation <ArrowUpRight className="h-4 w-4" /></Link>
          </div>

          <div>
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Explore</h2>
            <nav className="flex flex-col items-start gap-4">
              <Link to="/#services" className="font-medium text-foreground/80 transition-colors hover:text-electric">Services</Link>
              <Link to="/portfolio" className="font-medium text-foreground/80 transition-colors hover:text-electric">Our Work</Link>
              <Link to="/blog" className="font-medium text-foreground/80 transition-colors hover:text-electric">Blog</Link>
              <Link to="/contact" className="font-medium text-foreground/80 transition-colors hover:text-electric">Contact</Link>
            </nav>
          </div>

          <div>
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Services</h2>
            <ul className="flex flex-col gap-3 text-sm text-foreground/70">
              {services.map((service) => (
                <li key={service.title}><a href={service.sourceUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-electric">{service.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Connect</h2>
            <div className="flex flex-col gap-5 text-sm text-foreground/80">
              <a href={`mailto:${brand.email}`} className="flex items-center gap-3 transition-colors hover:text-electric"><Mail className="h-4 w-4 shrink-0 text-electric" />{brand.email}</a>
              <a href={brand.phoneHref} className="flex items-center gap-3 transition-colors hover:text-electric"><Phone className="h-4 w-4 shrink-0 text-electric" />{brand.phoneDisplay}</a>
              <span className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0 text-electric" />{brand.location}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border pt-7 text-xs text-muted-foreground md:flex-row">
          <p>© {currentYear} Hash Media. All rights reserved.</p>
          <p className="uppercase tracking-[0.18em]">Turning clicks into customers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
