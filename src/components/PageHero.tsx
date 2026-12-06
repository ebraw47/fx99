import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  crumbs: Crumb[];
};

export function PageHero({ eyebrow, title, description, crumbs }: PageHeroProps) {
  return (
    <header className="border-b border-violet-500/10 bg-hero-radial">
      <div className="container-page py-10 sm:py-12">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="heading-xl mt-3 max-w-3xl">{title}</h1>
        <p className="body-muted mt-4 max-w-2xl">{description}</p>
      </div>
    </header>
  );
}
