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
