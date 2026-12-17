import {
  Blocks,
  BrainCircuit,
  CloudCog,
  Cpu,
  GitMerge,
  Globe,
  Layers,
  PenTool,
  Smartphone,
} from "lucide-react";
import type { ServiceItem } from "@/types";

interface ServiceIconProps {
  name: ServiceItem["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "brain":
      return <BrainCircuit className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "blocks":
      return <Blocks className={className} aria-hidden="true" />;
    case "pen-tool":
      return <PenTool className={className} aria-hidden="true" />;
    case "git-merge":
      return <GitMerge className={className} aria-hidden="true" />;
    case "cloud":
      return <CloudCog className={className} aria-hidden="true" />;
  }
}
