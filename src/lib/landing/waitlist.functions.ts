import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(255),
});

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("waitlist_signups")
      .insert({ email: data.email });

    // Treat duplicate as success (idempotent join)
    if (error && error.code !== "23505") {
      console.error("waitlist insert failed:", error);
      return { ok: false as const, message: "Something went wrong. Try again?" };
    }
    return { ok: true as const };
  });

export const getWaitlistCount = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { count, error } = await supabaseAdmin
    .from("waitlist_signups")
    .select("*", { count: "exact", head: true });

  if (error) {
    console.error("waitlist count failed:", error);
    return { count: 0 };
  }
  return { count: count ?? 0 };
});
