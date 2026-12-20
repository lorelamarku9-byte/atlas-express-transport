import {
  Car, Clock, Cog, Factory, HardHat, Handshake, Layers, Maximize2, Package, Phone, Truck, Users, Wrench,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  car: Car, clock: Clock, cog: Cog, factory: Factory, hardhat: HardHat, handshake: Handshake,
  layers: Layers, maximize: Maximize2, package: Package, phone: Phone, truck: Truck, users: Users, wrench: Wrench,
};

export function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const C = map[name] ?? Package;
  return <C className={className} aria-hidden />;
}

/** Instagram glyph (outline camera), sized and coloured like the lucide icons. */
export function InstagramIcon({ className = "h-6 w-6", ...rest }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
