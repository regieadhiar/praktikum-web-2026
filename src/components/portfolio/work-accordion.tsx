"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { WORK_EXPERIENCE } from "@/lib/portfolio-data";

export function WorkAccordion() {
  return (
    <section id="work" className="scroll-mt-16 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-[-0.25px] text-foreground">
          Experience
        </h2>
        <span className="text-xs font-medium text-muted-foreground">
          Click role to expand
        </span>
      </div>

      <Accordion multiple={false} className="gap-3">
        {WORK_EXPERIENCE.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="rounded-md border border-border bg-card px-3 not-last:border-b"
          >
            <AccordionTrigger className="items-center gap-3 py-3 hover:no-underline">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar className="size-11 bg-card">
                  <AvatarFallback className="bg-transparent text-xs font-medium text-foreground">
                    {item.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col min-w-0 text-left">
                  <span className="text-base font-semibold tracking-[-0.15px] text-foreground truncate">
                    {item.company}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground truncate">
                    {item.role}
                  </span>
                </div>
              </div>

              <span className="text-xs font-normal text-muted-foreground tabular-nums whitespace-nowrap">
                {item.period}
              </span>
            </AccordionTrigger>

            <AccordionContent className="pb-3 pl-14 text-xs leading-[18px] text-muted-foreground text-pretty">
              {item.description}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
