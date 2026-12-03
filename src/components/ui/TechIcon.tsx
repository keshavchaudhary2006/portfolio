import {
  Brain,
  Cloud,
  Container,
  Cpu,
  Database,
  Eye,
  Flame,
  GitBranch,
  Globe,
  Layers,
  MessageSquareText,
  Network,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

interface TechIconProps {
  id: string;
  className?: string;
}

export function TechIcon({ id, className = "h-5 w-5" }: TechIconProps) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M12 2c-3.5 0-4.5 1.5-4.5 3.5V8h5v1H6.5C4.5 9 3 10.5 3 13s1.5 4 3.5 4H8v-2.2c0-1.8 1.5-3.3 3.3-3.3h4.2c1.4 0 2.5-1.1 2.5-2.5V5.5C18 3.5 16 2 12 2Z" />
          <path d="M12 22c3.5 0 4.5-1.5 4.5-3.5V16h-5v-1h6c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16v2.2c0 1.8-1.5 3.3-3.3 3.3H8.5C7.1 12.5 6 13.6 6 15v3.5C6 20.5 8 22 12 22Z" />
          <circle cx="10" cy="5.5" r="0.75" fill="currentColor" />
          <circle cx="14" cy="18.5" r="0.75" fill="currentColor" />
        </svg>
      );
    case "cpp":
      return (
        <span className="font-mono text-xs font-bold tracking-tighter">C++</span>
      );
    case "javascript":
      return (
        <span className="font-mono text-xs font-bold tracking-tight">JS</span>
      );
    case "typescript":
      return (
        <span className="font-mono text-xs font-bold tracking-tight">TS</span>
      );
    case "pytorch":
      return <Flame className={className} />;
    case "finbert":
      return <Sparkles className={className} />;
    case "ml":
      return <Brain className={className} />;
    case "dl":
      return <Network className={className} />;
    case "nlp":
      return <MessageSquareText className={className} />;
    case "cv":
      return <Eye className={className} />;
    case "fastapi":
      return <Zap className={className} />;
    case "flask":
      return <Terminal className={className} />;
    case "nodejs":
      return <Server className={className} />;
    case "expressjs":
      return <Cpu className={className} />;
    case "rest-apis":
      return <Globe className={className} />;
    case "postgresql":
      return <Database className={className} />;
    case "redis":
      return <Layers className={className} />;
    case "pgvector":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <circle cx="18" cy="18" r="2.2" />
          <path d="M7.8 16.2 16.2 7.8M8.2 18h7.6M18 8.2v7.6" />
        </svg>
      );
    case "chromadb":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
        </svg>
      );
    case "docker":
      return <Container className={className} />;
    case "azure":
      return <Cloud className={className} />;
    case "git":
      return <GitBranch className={className} />;
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 16V8l8.5 10.5M15.5 8v4.5" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M6.5 10.5C7.4 7.7 9.2 6.5 12 6.5c3.5 0 4.2 2.4 5.8 2.8 1.2.3 2.2-.1 3-.9-.9 2.8-2.7 4-5.5 4-3.5 0-4.2-2.4-5.8-2.8-1.2-.3-2.2.1-3 .9ZM3.5 16.5c.9-2.8 2.7-4 5.5-4 3.5 0 4.2 2.4 5.8 2.8 1.2.3 2.2-.1 3-.9-.9 2.8-2.7 4-5.5 4-3.5 0-4.2-2.4-5.8-2.8-1.2-.3-2.2.1-3 .9Z" />
        </svg>
      );
    default:
      return <Cpu className={className} />;
  }
}
