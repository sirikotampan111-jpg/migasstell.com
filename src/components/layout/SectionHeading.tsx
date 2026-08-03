"use client";

import FadeIn from "./FadeIn";
import { Badge } from "@/components/ui/badge";

export default function SectionHeading({
  badge,
  title,
  description,
}: {
  badge: string;
  title: string;
  description?: string;
}) {
  return (
    <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
      <Badge
        variant="secondary"
        className="mb-4 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest bg-amber-100 text-amber-800 hover:bg-amber-100"
      >
        {badge}
      </Badge>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          {description}
        </p>
      )}
    </FadeIn>
  );
}
