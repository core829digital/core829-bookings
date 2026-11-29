"use client";

import { use } from "react";
import { useSearchParams } from "next/navigation";
import { BookingWidget } from "@/components/BookingWidget";
import { serviceFromParam } from "@/lib/services";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";

export default function BookEventTypePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const searchParams = useSearchParams();
  const rescheduleToken = searchParams.get("reschedule");
  const initialService = serviceFromParam(searchParams.get("service"));

  return (
    <>
      <PublicHeader />
      <BookingWidget slug={slug} rescheduleToken={rescheduleToken} initialService={initialService} />
      <PublicFooter />
    </>
  );
}
