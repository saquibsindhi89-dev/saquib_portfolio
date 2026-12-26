import { Badge, Button, Container, Eyebrow, Shot } from "../ui.jsx";

const nav = [["Work", "#work"], ["Apps", "#apps"], ["Experience", "#experience"], ["Toolkit", "#toolkit"]];
const code = ["const stack = {", '  mobile: "RN",', '  web: "Next.js",', "  targets: [", '    "iOS",', '    "Android",', '    "Web"', "  ]", "};"];
const heading = "text-[32px] font-bold leading-[1.08] tracking-[-0.048em] md:text-[41px] md:leading-[44px]";

export default function Hero() {
  return (
    <header>
      <div className="px-4 py-5">
        <nav className="mx-auto flex max-w-[920px] items-center justify-between rounded-[32px] border border-line bg-white px-3 py-2 shadow-[0_8px_24px_#142e1f1c]">
          <a href="#top" className="flex items-center gap-[9px]">
            <span className="rounded-2xl bg-tint px-2 py-1.5 text-[11px] font-bold leading-[15px] text-brand">SS</span>
            <span className="text-sm font-bold">Saquib Sindhi</span>
          </a>
          <div className="hidden gap-[26px] text-sm font-semibold text-muted md:flex">
            {nav.map(([label, href]) => <a key={label} href={href} className="hover:text-brand">{label}</a>)}
          </div>
          <Button variant="brand" href="#contact">Let’s talk ↗</Button>
        </nav>
      </div>

      <Container className="flex flex-col pb-14 pt-10 lg:pt-[93px]">
        <div className="flex flex-col items-center justify-between gap-10 xl:flex-row xl:gap-6">
          <div className="flex w-full max-w-[350px] flex-col gap-[11px] pr-[5px] xl:text-right">
            <Eyebrow>MOBILE DEVELOPMENT</Eyebrow>
            <h2 className={heading}>React Native apps for iOS and Android.</h2>
            <p className="leading-6 text-muted">I’ve spent four years building mobile apps and responsive websites, from shopping and fitness to mobility and health tech.</p>
          </div>

          <div className="flex h-[398px] w-full max-w-[408px] shrink-0 overflow-hidden rounded-[30px] bg-tint">
            <Shot src="/assets/ada-app-store.png" alt="ADA app store screenshot" className="h-full w-1/2 object-cover" />
            <div className="flex w-1/2 flex-col justify-between bg-[#10271d] px-4 py-5 font-mono font-medium tracking-[0.03em] text-[#bfe8ca]">
              <p className="text-[10px]">SAQUIB.DEV / 01</p>
              <pre className="font-mono text-sm leading-7">
                {code.map((line, i) => (
                  <span key={line} className={`block ${i === 0 || i === code.length - 1 ? "text-[#edf8ef]" : ""}`}>{line}</span>
                ))}
              </pre>
              <p className="text-[10px]">BUILD → TEST → SHIP</p>
            </div>
          </div>

          <div className="flex w-full max-w-[350px] flex-col gap-[11px]">
            <Eyebrow>WEB & RELEASES</Eyebrow>
            <h2 className={heading}>Responsive web, from interface to release.</h2>
            <p className="leading-6 text-muted">Reusable components, REST API integrations, and production releases for apps people use.</p>
            <div className="flex flex-wrap gap-[9px]">
              <Button variant="dark" href="#work">See my work</Button>
              <Button href="/resume.pdf" download>Download résumé ↓</Button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 text-center">
          <Badge />
          <h1 className="text-[44px] font-bold leading-[1.07] tracking-[-0.048em] md:text-7xl xl:text-8xl xl:leading-[103px]">Saquib Mohammed Sindhi</h1>
          <Eyebrow>{"FRONTEND ENGINEER  /  REACT NATIVE + REACT.JS + NEXT.JS  /  UDAIPUR, INDIA"}</Eyebrow>
        </div>
      </Container>
    </header>
  );
}
