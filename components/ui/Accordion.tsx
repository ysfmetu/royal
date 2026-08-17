"use client";

import { useState, useCallback } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/faq";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div className="border-b border-stone-200 last:border-b-0">
      <button
        id={`faq-btn-${id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${id}`}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-stone-800 transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 md:text-lg"
      >
        <span>{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 flex-shrink-0 text-sage transition-transform duration-300",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>
      <div
        id={`faq-panel-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className="pb-5 text-sm leading-relaxed text-stone-600 md:text-base">
          {answer}
        </p>
      </div>
    </div>
  );
}

export interface AccordionData {
  id?: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items?: AccordionData[];
}

export default function Accordion({ items = faqItems }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items.length > 0 ? (items[0].id || "0") : null);

  const handleToggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className="divide-y-0 rounded-lg border border-stone-200 bg-white px-4 shadow-sm md:px-8">
      {items.map((item, index) => {
        const id = item.id || String(index);
        return (
          <AccordionItem
            key={id}
            id={id}
            question={item.question}
            answer={item.answer}
            isOpen={openId === id}
            onToggle={() => handleToggle(id)}
          />
        );
      })}
    </div>
  );
}
