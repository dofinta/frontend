import dofintaLogo from "../../assets/Dofinta Logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img src={dofintaLogo} alt="Dofinta" className={`h-12 w-auto object-contain ${className}`} />
  );
}
