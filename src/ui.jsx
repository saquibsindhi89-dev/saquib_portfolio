export const Container = ({ className = "", ...props }) => (
  <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-[100px] ${className}`} {...props} />
);

export const Eyebrow = ({ children, className = "text-xs leading-[17px] text-brand" }) => (
  <p className={`whitespace-pre-wrap font-mono font-medium tracking-[0.03em] ${className}`}>{children}</p>
);

const pill = "inline-block rounded-[25px] px-[17px] py-2.5 text-sm font-semibold leading-5 transition hover:opacity-80";
const variants = {
  brand: "bg-brand text-white",
  dark: "bg-ink text-white",
  light: "border border-line bg-white text-brand",
};
export const Button = ({ variant = "light", ...props }) => <a className={`${pill} ${variants[variant]}`} {...props} />;

export const Shot = ({ src, alt, className }) => (
  <img src={src} alt={alt} className={className}
    onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
);

export const Badge = () => (
  <span className="inline-flex items-center gap-2 rounded-full border border-brand bg-white px-4 py-1.5 text-sm font-semibold text-brand">
    <span className="size-2 rounded-full bg-emerald-500" />
    Immediate joiner · Open to work
  </span>
);

export const StoreLinks = ({ links }) =>
  links.map(([label, href]) => (
    <a key={label} href={href} target="_blank" rel="noreferrer"
      className="whitespace-nowrap rounded-[18px] border border-line bg-white px-3 py-[7px] text-[13px] font-semibold leading-[18px] text-brand hover:bg-tint">
      {label} ↗
    </a>
  ));
