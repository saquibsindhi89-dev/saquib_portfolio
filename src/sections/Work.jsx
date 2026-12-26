import { caseStudies, projects, stats } from "../data.js";
import { Container, Eyebrow, Shot, StoreLinks } from "../ui.jsx";

const SectionHeading = ({ eyebrow, title, text }) => (
  <div className="flex flex-col gap-1.5">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="text-4xl font-bold tracking-[-0.045em] md:text-[53px] md:leading-[60px]">{title}</h2>
    <p className="text-lg leading-[27px] text-muted">{text}</p>
  </div>
);

export default function Work() {
  return (
    <main>
      <Container className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col gap-[5px] rounded-[10px] border border-line bg-white px-5 py-[21px]">
            <p className="text-[32px] font-bold leading-[54px] tracking-[-0.04em] text-brand md:text-[40px]">{value}</p>
            <p className="text-[13px] leading-[18px] text-muted">{label}</p>
          </div>
        ))}
      </Container>

      <Container id="work" className="flex flex-col gap-7 pb-[72px] pt-[73px]">
        <SectionHeading eyebrow={"01  /  CASE STUDIES"} title="Selected work" text="A closer look at what I built, how I shipped it, and what changed for users." />

        <div className="flex flex-col gap-[18px]">
          {caseStudies.map((p, i) => (
            <article key={p.name} className="flex flex-col gap-8 rounded-[22px] border border-line bg-white px-6 py-[22px] lg:flex-row lg:items-center">
              <div className={`flex h-[258px] shrink-0 items-center justify-center gap-[18px] rounded-[15px] px-3 lg:w-[392px] ${p.bg}`}>
                <Shot src={p.image} alt={`${p.name} store screenshot`} className="h-[234px] w-28 rounded-[7px] object-cover" />
                <div className="flex w-[171px] flex-col gap-1.5">
                  <Eyebrow className="text-[10px] leading-[14px] text-brand">PROJECT 0{i + 1}</Eyebrow>
                  <p className="text-[21px] font-bold leading-7 md:text-[25px]">{p.outcome}</p>
                </div>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                <Eyebrow className="text-[11px] leading-[15px] text-brand">{p.category}</Eyebrow>
                <h3 className="text-[28px] font-bold tracking-[-0.045em] md:text-4xl md:leading-[41px]">{p.name}</h3>
                <p className="leading-6 text-muted">{p.text}</p>
                <p className="whitespace-pre-wrap text-[13px] font-semibold leading-[18px] text-brand">{p.stack}</p>
                <div className="flex flex-wrap gap-2"><StoreLinks links={p.links} /></div>
              </div>
            </article>
          ))}
        </div>

        <div id="apps" className="flex flex-col gap-[23px] pt-[37px]">
          <SectionHeading eyebrow={"02  /  APP DIRECTORY"} title="All apps & projects" text="Ten projects across commerce, health, mobility and education, with live links where available." />
          <ul className="divide-y divide-line rounded-[20px] border border-line bg-white px-5 py-2">
            {projects.map((p, i) => (
              <li key={p.name} className="flex flex-col gap-3 px-[5px] py-[15px] lg:flex-row lg:items-center lg:gap-[22px]">
                <div className="flex shrink-0 flex-col gap-1 lg:w-[275px]">
                  <Eyebrow className="text-[10px] leading-[14px] text-brand">{`${String(i + 1).padStart(2, "0")}  /  ${p.category}`}</Eyebrow>
                  <h3 className="flex items-center gap-2.5 text-xl font-semibold leading-[27px]">
                    {p.icon && <Shot src={p.icon} alt="" className="size-9 shrink-0 rounded-lg object-cover" />}
                    {p.name}
                  </h3>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
                  <p className="font-semibold leading-5">{p.outcome}</p>
                  <p className="leading-[21px] text-muted">{p.text}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-1.5 lg:w-[249px] lg:justify-end">
                  {p.links.length ? <StoreLinks links={p.links} /> : <span className="text-xs text-muted">No confirmed public link</span>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </main>
  );
}
