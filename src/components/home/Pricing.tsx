import { Check } from "lucide-react";
import { Reveal, SectionHeading, SlideFrame } from "../common/Reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { PayPalCheckoutButton } from "./PayPalCheckoutButton";

export const plans: {
  name: string;
  tag: string;
  price: string;
  billingPeriod?: string;
  description: string;
  items: string[];
  action?: string;
  paypalAmount?: string;
  featured?: boolean;
}[] = [
  {
    name: "Basic",
    tag: "For growing teams",
    price: "$29",
    billingPeriod: "/ month",
    description: "Suitable for small teams getting started.",
    action: "Get started",
    paypalAmount: "29.00",
    items: [
      "Core employee profiles (limited)",
      "Small number of users",
      "Single organizational unit",
      "Standard workforce reports",
      "Basic role requirements",
    ],
  },
  {
    name: "Professional",
    tag: "For established organizations",
    price: "$179",
    billingPeriod: "/ month",
    description: "More tools for growing organizations.",
    action: "Get started",
    paypalAmount: "179.00",
    items: [
      "Expanded employee profile limit",
      "More users and permissions",
      "Multiple organizational units",
      "Advanced workforce reporting",
      "Advanced skills gap analysis",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    tag: "For complex workforces",
    price: "Custom pricing",
    description: "A tailored solution for large organizations.",
    items: [
      "Custom employee profile limits",
      "Unlimited users",
      "Unlimited organizational units",
      "Custom reporting",
      "Full administrative & governance controls",
    ],
    action: "Contact us",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24">
      <SlideFrame />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Pricing plans"
          title="Find the Right Plan for Your Team"
          intro="Our pricing plans are coming soon. Contact us to learn more."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={`flex h-full flex-col rounded-2xl p-7 ${p.featured ? "bg-card ring-2 ring-primary" : "panel"}`}
              >
                {p.featured && (
                  <span className="mb-4 self-start rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-primary-foreground">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-primary-glow">
                  {p.name}
                </h3>
                <p className="text-sm text-muted-foreground">{p.tag}</p>
                <p className="mt-6 flex items-baseline gap-2 font-display font-bold">
                  <span className={p.billingPeriod ? "text-4xl" : "text-3xl"}>{p.price}</span>
                  {p.billingPeriod && (
                    <span className="font-sans text-sm font-medium text-muted-foreground">
                      {p.billingPeriod}
                    </span>
                  )}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {p.paypalAmount ? (
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className={`mt-8 rounded-full py-3 text-center text-xs font-bold uppercase tracking-[0.18em] ${p.featured ? "bg-gold text-primary-foreground" : "border border-primary/50 text-primary-glow hover:bg-primary/10"}`}
                      >
                        {p.action}
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="font-display text-2xl uppercase text-primary-glow">
                          {p.name} checkout
                        </DialogTitle>
                        <DialogDescription>
                          Complete a one-time USD Sandbox payment of {p.price}. This is not a
                          recurring subscription.
                        </DialogDescription>
                      </DialogHeader>
                      <PayPalCheckoutButton amount={p.paypalAmount} planName={p.name} />
                    </DialogContent>
                  </Dialog>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("contact")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className={`mt-8 rounded-full py-3 text-center text-xs font-bold uppercase tracking-[0.18em] ${p.featured ? "bg-gold text-primary-foreground" : "border border-primary/50 text-primary-glow hover:bg-primary/10"}`}
                  >
                    {p.action}
                  </button>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
