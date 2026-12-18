import type { ReactNode, SVGProps } from "react";

function Stroke({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconOverview(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </Stroke>
  );
}

export function IconVideo(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <rect x="3" y="6" width="12" height="12" rx="2" />
      <path d="M15 10.2 20.5 8v8L15 13.8z" />
    </Stroke>
  );
}

export function IconImage(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <circle cx="9" cy="10" r="1.4" />
      <path d="m7 16 3.2-3.2a1 1 0 0 1 1.4 0L16 17" />
    </Stroke>
  );
}

export function IconTemplates(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <rect x="4" y="4" width="7" height="16" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </Stroke>
  );
}

export function IconLibrary(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <path d="M4 6.5h16M4 12h16M4 17.5h10" />
    </Stroke>
  );
}

export function IconPlans(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M3.5 10h17M7 14.5h4" />
    </Stroke>
  );
}

export function IconSettings(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" />
    </Stroke>
  );
}

export function IconMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Stroke>
  );
}

export function IconClose(props: SVGProps<SVGSVGElement>) {
  return (
    <Stroke {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Stroke>
  );
}
