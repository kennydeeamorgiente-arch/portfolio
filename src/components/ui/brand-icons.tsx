import type { ComponentType, SVGProps } from "react";

type BrandIconProps = SVGProps<SVGSVGElement>;
type TechIconProps = BrandIconProps & {
  name: string;
};

export function FacebookIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M14.2 8.1V6.7c0-.7.5-.9.9-.9h2.1V2.3L14.3 2c-3.2 0-4.9 1.9-4.9 5.3v.8H6.8v3.8h2.6V22h4.1V11.9h3.1l.5-3.8h-3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GitHubIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.6 8c-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6a3.9 3.9 0 0 1 1 2.7c0 3.8-2.3 4.7-4.6 5 .4.3.7 1 .7 2v3.3c0 .3.2.6.8.5A10 10 0 0 0 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.9 2.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7.1A4.9 4.9 0 1 1 12 17a4.9 4.9 0 0 1 0-9.9Zm0 2A2.9 2.9 0 1 0 12 15a2.9 2.9 0 0 0 0-5.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LinkedInIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M5.2 8.9H2.4V22h2.8V8.9ZM3.8 2A1.8 1.8 0 1 0 3.8 5.6 1.8 1.8 0 0 0 3.8 2Zm7.2 6.9H8.3V22H11v-6.8c0-1.8.8-3.2 2.5-3.2 1.5 0 2.1 1.1 2.1 3V22h2.8v-7.7c0-3.8-2-5.6-4.6-5.6-2 0-3.1 1.1-3.6 1.9h-.1l-.1-1.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TechIcon({ name, ...props }: TechIconProps) {
  const Icon = techIcons[getTechIconKey(name)] ?? GenericTechIcon;

  return <Icon {...props} />;
}

function getTechIconKey(name: string) {
  const value = name.toLowerCase();

  if (value.includes("next")) return "next";
  if (value.includes("react native") || value.includes("react")) return "react";
  if (value.includes("tailwind")) return "tailwind";
  if (value.includes("typescript")) return "typescript";
  if (value.includes("javascript") || value.includes("ajax")) return "javascript";
  if (value.includes("jquery")) return "jquery";
  if (value.includes("html")) return "html";
  if (value.includes("css")) return "css";
  if (value.includes("bootstrap")) return "bootstrap";
  if (value.includes("flutter")) return "flutter";
  if (value.includes("framer")) return "framer";
  if (value.includes("gsap")) return "gsap";
  if (value.includes("node")) return "node";
  if (value.includes("php views") || value === "php") return "php";
  if (value.includes("codeigniter")) return "codeigniter";
  if (value.includes("mysql") || value.includes("mariadb")) return "mysql";
  if (value.includes("postgres")) return "postgresql";
  if (value.includes("git") && !value.includes("github")) return "git";
  if (value.includes("github")) return "github";
  if (value.includes("vercel")) return "vercel";
  if (value.includes("xampp")) return "xampp";
  if (value.includes("figma")) return "figma";
  if (value.includes("wordpress")) return "wordpress";
  if (value.includes("chatgpt")) return "chatgpt";
  if (value.includes("openai")) return "openai";
  if (value.includes("codex")) return "codex";
  if (value.includes("ollama")) return "ollama";
  if (value.includes("prompt")) return "prompt";
  if (value.includes("gmail")) return "gmail";
  if (value.includes("oauth")) return "oauth";
  if (value.includes("websocket")) return "websocket";
  if (value.includes("api") || value.includes("rest")) return "api";
  if (value.includes("vector")) return "vector";
  if (value.includes("network")) return "network";
  if (value.includes("system")) return "system";

  return "generic";
}

const techIcons: Record<string, ComponentType<BrandIconProps>> = {
  api: ApiIcon,
  bootstrap: BootstrapIcon,
  chatgpt: ChatGptIcon,
  codex: CodexIcon,
  codeigniter: CodeIgniterIcon,
  css: CssIcon,
  figma: FigmaIcon,
  flutter: FlutterIcon,
  framer: FramerIcon,
  generic: GenericTechIcon,
  git: GitIcon,
  github: GitHubIcon,
  gmail: GmailIcon,
  gsap: GsapIcon,
  html: HtmlIcon,
  javascript: JavaScriptIcon,
  jquery: JQueryIcon,
  mysql: MySqlIcon,
  network: NetworkIcon,
  next: NextIcon,
  node: NodeIcon,
  oauth: OAuthIcon,
  ollama: OllamaIcon,
  openai: OpenAiIcon,
  php: PhpIcon,
  prompt: PromptIcon,
  postgresql: PostgreSqlIcon,
  react: ReactIcon,
  system: SystemIcon,
  tailwind: TailwindIcon,
  typescript: TypeScriptIcon,
  vector: VectorIcon,
  vercel: VercelIcon,
  websocket: WebSocketIcon,
  wordpress: WordPressIcon,
  xampp: XamppIcon,
};

function JavaScriptIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
      <text x="12" y="16.2" fill="#1f1f1f" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="700" textAnchor="middle">
        JS
      </text>
    </svg>
  );
}

function TypeScriptIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
      <text x="12" y="16.2" fill="#fff" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="700" textAnchor="middle">
        TS
      </text>
    </svg>
  );
}

function ReactIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="9" ry="3.7" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" />
      </g>
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
    </svg>
  );
}

function NextIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10" fill="#050505" stroke="rgba(247,241,236,.45)" strokeWidth="1" />
      <path d="M8 16V8h1.6l5.1 8H13L9.7 10.9V16H8Z" fill="#fff" />
      <path d="M15.5 8h1.4v8h-1.4V8Z" fill="#fff" />
    </svg>
  );
}

function TailwindIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        d="M6.5 10.2c1.1-4.4 3.9-6.1 8.3-5 2.1.5 3.1 1.7 4 2.7.6.7 1.1 1.2 2.2 1.5-1.1 4.4-3.9 6.1-8.3 5-2.1-.5-3.1-1.7-4-2.7-.6-.7-1.1-1.2-2.2-1.5Zm-3.5 4.4c1.1-4.4 3.9-6.1 8.3-5 2.1.5 3.1 1.7 4 2.7.6.7 1.1 1.2 2.2 1.5-1.1 4.4-3.9 6.1-8.3 5-2.1-.5-3.1-1.7-4-2.7-.6-.7-1.1-1.2-2.2-1.5Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

function NodeIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="m12 2.7 8.1 4.6v9.4L12 21.3l-8.1-4.6V7.3L12 2.7Z" fill="#5FA04E" />
      <text x="12" y="14.8" fill="#fff" fontFamily="Arial, sans-serif" fontSize="5.8" fontWeight="700" textAnchor="middle">
        node
      </text>
    </svg>
  );
}

function PhpIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
      <text x="12" y="14.6" fill="#fff" fontFamily="Arial, sans-serif" fontSize="6.7" fontWeight="700" textAnchor="middle">
        PHP
      </text>
    </svg>
  );
}

function MySqlIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <ellipse cx="12" cy="6.2" rx="8.4" ry="3.4" fill="#00758F" />
      <path d="M3.6 6.2v8.9c0 1.9 3.8 3.4 8.4 3.4s8.4-1.5 8.4-3.4V6.2c0 1.9-3.8 3.4-8.4 3.4S3.6 8.1 3.6 6.2Z" fill="#F29111" />
      <path d="M3.6 10.5c0 1.9 3.8 3.4 8.4 3.4s8.4-1.5 8.4-3.4" fill="none" stroke="#fff" strokeOpacity=".55" />
      <text x="12" y="17" fill="#fff" fontFamily="Arial, sans-serif" fontSize="5" fontWeight="700" textAnchor="middle">
        SQL
      </text>
    </svg>
  );
}

function PostgreSqlIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10" fill="#336791" />
      <text x="12" y="15.2" fill="#fff" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">
        Pg
      </text>
    </svg>
  );
}

function CodeIgniterIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M12.9 2.2c1 3.3-.9 4.8-.9 6.6 0 1.2.8 2 1.9 2 .9 0 1.8-.5 2.1-1.5 2 1.7 3.1 3.5 3.1 5.9 0 3.8-3.1 6.6-7.1 6.6s-7.1-2.8-7.1-6.6c0-2.6 1.5-4.6 3.7-6.4 1.7-1.4 3.1-3.1 4.3-6.6Z" fill="#EE4623" />
      <path d="M12 12.3c1.9 1.5 2.8 2.6 2.8 4.1a2.8 2.8 0 0 1-5.6 0c0-1.5.9-2.6 2.8-4.1Z" fill="#fff" fillOpacity=".82" />
    </svg>
  );
}

function BootstrapIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="20" height="18" x="2" y="3" rx="5" fill="#7952B3" />
      <text x="12" y="16.2" fill="#fff" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" textAnchor="middle">
        B
      </text>
    </svg>
  );
}

function JQueryIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M17.7 17.4c-4.4 2.1-9.7.3-11.8-4.1-1.2-2.5-1-5.2.2-7.4A8.5 8.5 0 0 0 19.8 16c-.6.6-1.3 1-2.1 1.4Z" fill="#0769AD" />
      <path d="M17.7 13.6c-2.9 1.2-6.3-.1-7.6-3-.6-1.4-.6-2.8-.2-4.1a5.8 5.8 0 0 0 8.7 6.6l-.9.5Z" fill="#7ACEF4" />
    </svg>
  );
}

function HtmlIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="m4 2 1.4 17.4L12 22l6.6-2.6L20 2H4Z" fill="#E34F26" />
      <path d="M12 4v15l4.2-1.5.9-11.2H12Z" fill="#F06529" />
      <path d="M8 7h8l-.2 2H10.2l.2 2h5.2l-.5 5.1-3.1.9-3.1-.9-.2-2.5h2l.1 1 1.2.3 1.2-.3.2-1.7H8.4L8 7Z" fill="#fff" />
    </svg>
  );
}

function CssIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="m4 2 1.4 17.4L12 22l6.6-2.6L20 2H4Z" fill="#1572B6" />
      <path d="M12 4v15l4.2-1.5.9-11.2H12Z" fill="#33A9DC" />
      <path d="M8.2 7h7.6l-.2 2h-5.4l.1 1.5h5.1l-.5 5.6-2.9.9-2.9-.9-.2-2.3h2l.1.8 1 .3 1-.3.2-2.1H8.7L8.2 7Z" fill="#fff" />
    </svg>
  );
}

function FlutterIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M14.7 2 4 12.7l3.3 3.3L21.3 2h-6.6Z" fill="#54C5F8" />
      <path d="m14.7 12.1-5.3 5.3 3.3 3.3 8.6-8.6h-6.6Z" fill="#01579B" />
      <path d="m9.4 17.4 3.3-3.3 3.3 3.3-3.3 3.3-3.3-3.3Z" fill="#29B6F6" />
    </svg>
  );
}

function FramerIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M6 3h12v6H6V3Zm0 6h12l-6 6H6V9Zm0 6h6v6l-6-6Z" fill="#fff" />
    </svg>
  );
}

function GsapIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" fill="#88CE02" />
      <text x="12" y="15.4" fill="#101114" fontFamily="Arial, sans-serif" fontSize="6" fontWeight="800" textAnchor="middle">
        GSAP
      </text>
    </svg>
  );
}

function GitIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="15.5" height="15.5" x="4.2" y="4.2" rx="2" fill="#F05032" transform="rotate(45 12 12)" />
      <path d="M9 8.8v5.1m0-5.1 5.9 5.9M9 13.9h5.1" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="1.5" />
      <circle cx="9" cy="8.8" r="1.6" fill="#fff" />
      <circle cx="9" cy="13.9" r="1.6" fill="#fff" />
      <circle cx="14.9" cy="14.7" r="1.6" fill="#fff" />
    </svg>
  );
}

function VercelIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="m12 4 10 16H2L12 4Z" fill="#fff" />
    </svg>
  );
}

function XamppIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="4" fill="#FB7A24" />
      <path d="m7.2 7.4 3.5 4.6-3.5 4.6h2.7l2.2-3.1 2.2 3.1H17L13.5 12 17 7.4h-2.7l-2.2 3.1-2.2-3.1H7.2Z" fill="#fff" />
    </svg>
  );
}

function FigmaIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="9" cy="5.5" r="3.5" fill="#F24E1E" />
      <circle cx="15" cy="5.5" r="3.5" fill="#FF7262" />
      <circle cx="9" cy="12" r="3.5" fill="#A259FF" />
      <circle cx="15" cy="12" r="3.5" fill="#1ABCFE" />
      <circle cx="9" cy="18.5" r="3.5" fill="#0ACF83" />
    </svg>
  );
}

function WordPressIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10" fill="#21759B" />
      <text x="12" y="16" fill="#fff" fontFamily="Georgia, serif" fontSize="11" fontWeight="700" textAnchor="middle">
        W
      </text>
    </svg>
  );
}

function GmailIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M4 6h16v12H4V6Z" fill="#fff" />
      <path d="M4 6v12h3V9.6L12 13l5-3.4V18h3V6l-8 5.4L4 6Z" fill="#EA4335" />
      <path d="M4 6 12 11.4 20 6" fill="none" stroke="#FBBC04" strokeWidth="1.3" />
    </svg>
  );
}

function OpenAiIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <g fill="none" stroke="#F7F1EC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
        <path d="M8.6 4.3a4 4 0 0 1 6.8 1.6 4 4 0 0 1 4.1 5.6 4 4 0 0 1-1.9 6.5 4 4 0 0 1-6.8 1.7 4 4 0 0 1-5.9-4 4 4 0 0 1-.3-7.6 4 4 0 0 1 4-4.4Z" />
        <path d="M8.8 8.5 12 6.7l3.2 1.8v3.7L12 14l-3.2-1.8V8.5Z" />
        <path d="m8.8 12.2-2.9 1.7m9.3-5.4 2.9-1.7M12 14v3.4" />
      </g>
    </svg>
  );
}

function ChatGptIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10" fill="#10A37F" />
      <path
        d="M8.5 6.7a3.5 3.5 0 0 1 5.8-1.2 3.5 3.5 0 0 1 4.1 4.5 3.5 3.5 0 0 1-1.8 5.4 3.5 3.5 0 0 1-5.4 3.1 3.5 3.5 0 0 1-4.7-4 3.5 3.5 0 0 1 2-7.8Z"
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.35"
      />
      <path d="m8.9 10.1 3.1-1.8 3.1 1.8v3.6L12 15.5l-3.1-1.8v-3.6Z" fill="none" stroke="#fff" strokeLinejoin="round" strokeWidth="1.1" />
    </svg>
  );
}

function CodexIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="19" height="19" x="2.5" y="2.5" rx="5" fill="#AEB8FF" />
      <path d="m9.4 8.2-3.8 3.8 3.8 3.8m5.2-7.6 3.8 3.8-3.8 3.8" fill="none" stroke="#101114" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="m13.1 7.7-2.2 8.6" stroke="#101114" strokeLinecap="round" strokeWidth="1.6" />
    </svg>
  );
}

function OllamaIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="18" height="18" x="3" y="3" rx="9" fill="#F7F1EC" />
      <path d="M8 12.5c0-3 1.6-5.4 4-5.4s4 2.4 4 5.4V18H8v-5.5Z" fill="#101114" />
      <circle cx="10" cy="12" r=".9" fill="#F7F1EC" />
      <circle cx="14" cy="12" r=".9" fill="#F7F1EC" />
      <path d="M9.8 16h4.4" stroke="#F7F1EC" strokeLinecap="round" strokeWidth="1.2" />
    </svg>
  );
}

function PromptIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="18" height="14" x="3" y="5" rx="3" fill="#E6C7F2" />
      <path d="m8 10 3 2-3 2m5.2.2H17" fill="none" stroke="#101114" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function OAuthIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="10" cy="10" r="5.2" fill="#AEB8FF" />
      <path d="M13.8 13.8 21 21m-2.5-2.5 2.1-2.1m-4 0 2.1-2.1" stroke="#F7F1EC" strokeLinecap="round" strokeWidth="2" />
      <circle cx="10" cy="10" r="2" fill="#101114" />
    </svg>
  );
}

function ApiIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="18" height="14" x="3" y="5" rx="3" fill="#B8D8C4" />
      <path d="m9 9-3 3 3 3m6-6 3 3-3 3" fill="none" stroke="#101114" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function WebSocketIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="7" cy="12" r="3" fill="#F2B6A0" />
      <circle cx="17" cy="12" r="3" fill="#AEB8FF" />
      <path d="M10 12h4M7 7.5c2.9-2.8 7.1-2.8 10 0M7 16.5c2.9 2.8 7.1 2.8 10 0" fill="none" stroke="#F7F1EC" strokeLinecap="round" strokeWidth="1.4" />
    </svg>
  );
}

function VectorIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="6" cy="7" r="3" fill="#F2B6A0" />
      <circle cx="18" cy="8" r="3" fill="#B8D8C4" />
      <circle cx="12" cy="18" r="3" fill="#AEB8FF" />
      <path d="m8.6 8.2 6.8-.4M7.6 9.6l3 6M16.5 10.3l-3.1 5.3" stroke="#F7F1EC" strokeWidth="1.2" />
    </svg>
  );
}

function NetworkIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M12 6v5m0 0-5 5m5-5 5 5" fill="none" stroke="#B8D8C4" strokeLinecap="round" strokeWidth="1.8" />
      <circle cx="12" cy="5" r="3" fill="#B8D8C4" />
      <circle cx="7" cy="17" r="3" fill="#F2B6A0" />
      <circle cx="17" cy="17" r="3" fill="#AEB8FF" />
    </svg>
  );
}

function SystemIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="7" height="7" x="3" y="4" rx="1.5" fill="#F2B6A0" />
      <rect width="7" height="7" x="14" y="4" rx="1.5" fill="#B8D8C4" />
      <rect width="7" height="7" x="8.5" y="14" rx="1.5" fill="#AEB8FF" />
      <path d="M10 7.5h4M7.5 11v3m9-3v3" stroke="#F7F1EC" strokeWidth="1.1" />
    </svg>
  );
}

function GenericTechIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="18" height="18" x="3" y="3" rx="5" fill="#292833" stroke="#F2B6A0" strokeWidth="1.4" />
      <path d="m10 8-4 4 4 4m4-8 4 4-4 4" fill="none" stroke="#F7F1EC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  );
}
