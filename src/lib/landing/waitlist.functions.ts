import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(255),
});

function hasSupabaseAdminConfig() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export const joinWaitlist = createServerFn({ method: "POST" })
  .validator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    if (!hasSupabaseAdminConfig()) {
      return {
        ok: false as const,
        message: "Waitlist signup isn't connected yet. Please try again soon.",
      };
    }

    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("waitlist_signups").insert({ email: data.email });

      // Treat duplicate as success (idempotent join)
      if (error && error.code !== "23505") {
        console.error("waitlist insert failed:", error);
        return { ok: false as const, message: "Something went wrong. Try again?" };
      }
      return { ok: true as const };
    } catch (err) {
      console.error("waitlist insert failed:", err);
      return { ok: false as const, message: "Something went wrong. Try again?" };
    }
  });

export const getWaitlistCount = createServerFn({ method: "GET" }).handler(async () => {
  if (!hasSupabaseAdminConfig()) {
    return { count: 0 };
  }

  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { count, error } = await supabaseAdmin
      .from("waitlist_signups")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("waitlist count failed:", error);
      return { count: 0 };
    }
    return { count: count ?? 0 };
  } catch (err) {
    console.error("waitlist count failed:", err);
    return { count: 0 };
  }
});
