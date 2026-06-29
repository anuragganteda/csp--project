import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — KalaKart" },
      { name: "description", content: "Common questions for buyers and artisans on KalaKart." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <div className="container mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-display text-4xl font-bold">Frequently asked questions</h1>

        <h2 className="mt-10 font-display text-xl font-bold">For Buyers</h2>
        <Accordion type="single" collapsible className="mt-3">
          {[
            [
              "How are products shipped?",
              "Each artisan ships directly to you, carefully packed. Most orders arrive within 5-10 days across India. We're working on faster delivery options.",
            ],
            [
              "Are these products really handmade?",
              "Yes — every product on KalaKart is handmade by an individual artisan or small workshop. Each piece is unique and may vary slightly from photos.",
            ],
            [
              "What if I have a problem with my order?",
              "Reach out within 7 days of delivery. We'll work with the artisan to resolve issues fairly — replacement, refund, or repair.",
            ],
            [
              "Do you ship internationally?",
              "International shipping is coming soon. For now, we ship across India.",
            ],
          ].map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-left">{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <h2 className="mt-10 font-display text-xl font-bold">For Artisans</h2>
        <Accordion type="single" collapsible className="mt-3">
          {[
            [
              "How do I start selling?",
              "Create a free account, head to your dashboard, and complete your artisan profile. You can list products in minutes.",
            ],
            [
              "What does KalaKart charge?",
              "We take a small platform fee per order — much lower than typical marketplaces — to keep the platform running and to invest in marketing.",
            ],
            [
              "How do I get paid?",
              "Payments are settled to your bank account weekly. We provide a clear earnings dashboard.",
            ],
            [
              "Can I sell from anywhere in India?",
              "Yes. We currently focus on Andhra Pradesh artisans but accept applications from across the country.",
            ],
          ].map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-left">{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SiteLayout>
  ),
});
