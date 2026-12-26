import { education, jobs, skills, strengths } from "../data.js";
import { Badge, Button, Container, Eyebrow } from "../ui.jsx";

const title = "text-4xl font-bold tracking-[-0.04em] md:text-[52px] md:leading-[58px]";

export default function About() {
  return (
    <>
      <section>
        <Container className="flex flex-col gap-[26px] pb-[72px]">
          <h2 className={title}>Why work with me</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {strengths.map(([name, text]) => (
              <div key={name} className="flex flex-col gap-2 rounded-xl border border-line bg-white px-6 py-5">
                <h3 className="text-xl font-semibold leading-[27px]">{name}</h3>
                <p className="text-[15px] leading-[23px] text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="experience" className="bg-band">
        <Container className="flex flex-col gap-[30px] py-[66px]">
          <div className="flex flex-col items-start gap-2">
            <Eyebrow>{"03  /  CAREER"}</Eyebrow>
            <h2 className={title}>Experience</h2>
            <p className="text-lg leading-[27px] text-muted">Frontend roles spanning responsive storefronts and cross-platform app releases.</p>
            <Button href="/resume.pdf" download>Download résumé (PDF) ↓</Button>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {jobs.map((job) => (
              <li key={job.company} className="flex flex-col gap-3 py-[22px] md:flex-row md:gap-[35px]">
                <div className="flex shrink-0 flex-col gap-[5px] md:w-[258px]">
                  <Eyebrow>{job.dates}</Eyebrow>
                  <p className="text-sm leading-5 text-muted">{job.place}</p>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
                  <h3 className="text-[25px] font-bold leading-8">{job.company}</h3>
                  <p className="text-[15px] font-semibold leading-[21px]">{job.role}</p>
                  <ul className="text-[15px] leading-[25px] text-muted">
                    {job.points.map((point) => <li key={point}>• {point}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="toolkit">
        <Container className="flex flex-col gap-[26px] pb-[55px] pt-[70px]">
          <div className="flex flex-col gap-2">
            <Eyebrow>{"04  /  SKILLS"}</Eyebrow>
            <h2 className={title}>Technical toolkit</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {skills.map(([name, list]) => (
              <div key={name} className="flex flex-col gap-2 rounded-xl border border-line bg-white px-6 py-5">
                <h3 className="text-xl font-semibold leading-[27px]">{name}</h3>
                <p className="text-[15px] leading-[23px] text-muted">{list}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="pb-[58px]">
        <div className="grid gap-[25px] border-t border-line pt-6 md:grid-cols-3">
          {education.map(([label, name, detail]) => (
            <div key={label} className="flex flex-col gap-1">
              <Eyebrow className="text-[11px] leading-[15px] text-brand">{label}</Eyebrow>
              <p className="text-[17px] font-semibold leading-6">{name}</p>
              <p className="text-sm leading-[21px] text-muted">{detail}</p>
            </div>
          ))}
        </div>
      </Container>

      <footer id="contact">
        <Container className="flex flex-col gap-[25px] pb-[25px]">
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-tint px-6 py-8 md:flex-row md:items-center md:px-9">
            <div className="flex flex-col gap-2">
              <Eyebrow className="text-xs leading-[17px]">{"05  /  CONTACT"}</Eyebrow>
              <h2 className="text-4xl font-bold tracking-[-0.04em] md:text-[49px] md:leading-[54px]">Let’s work together.</h2>
              <p className="leading-[22px]">Based in Udaipur, Rajasthan, India.</p>
              <div><Badge /></div>
            </div>
            <div className="flex flex-col items-start gap-2.5 text-[15px] font-semibold text-brand md:items-end">
              <a href="mailto:saquib.sindhi89@gmail.com" className="break-all rounded-lg bg-brand px-4 py-[11px] leading-[21px] text-white hover:opacity-80">saquib.sindhi89@gmail.com ↗</a>
              <a href="https://www.linkedin.com/in/saquib-sindhi-75b565316/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
              <a href="tel:+918233897869" className="text-sm">Call +91 82338 97869</a>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-muted">
            <Eyebrow className="text-[11px] leading-[15px]">SAQUIB MOHAMMED SINDHI</Eyebrow>
            <Eyebrow className="text-[11px] leading-[15px]">{"FRONTEND ENGINEER  /  PORTFOLIO"}</Eyebrow>
          </div>
        </Container>
      </footer>
    </>
  );
}
