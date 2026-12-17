import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const schema = z.object({
  name: z.string().trim().min(1, "Please share your name.").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid email.").max(255),
  message: z.string().trim().min(5, "Please write a bit more.").max(2000),
});

export const submitContact = createServerFn({ method: "POST" })
  .validator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return {
        ok: false as const,
        message: "Contact form isn't connected yet. Please try again soon.",
      };
    }

    try {
      const { error } = await supabaseAdmin.from("contact_messages").insert(data);
      if (error) {
        console.error("contact insert failed:", error);
        return { ok: false as const, message: "Something went wrong. Try again?" };
      }
      return { ok: true as const };
    } catch (err) {
      console.error("contact insert failed:", err);
      return { ok: false as const, message: "Something went wrong. Try again?" };
    }
  });
