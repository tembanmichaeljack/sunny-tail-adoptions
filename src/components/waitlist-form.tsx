import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { joinWaitlist } from "@/lib/enquiries.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function WaitlistForm() {
  const send = useServerFn(joinWaitlist);
  const mutation = useMutation({ mutationFn: send });
  const [message, setMessage] = useState("");
  return <section className="py-16"><div className="mx-auto max-w-3xl px-5"><h2 className="text-3xl">Upcoming-litter waitlist</h2><p className="mt-3 text-muted-foreground">Record your interest. Joining does not reserve a puppy or guarantee availability.</p>
    <form className="mt-6 space-y-4 rounded-3xl border border-border bg-card p-6" onSubmit={async (event) => {
      event.preventDefault(); if (mutation.isPending) return;
      const form = event.currentTarget; const fd = new FormData(form);
      const value = (key: string) => String(fd.get(key) ?? "");
      setMessage("");
      try { const result = await mutation.mutateAsync({ data: { full_name: value("full_name"), email: value("email"), phone: value("phone"), preferences: value("preferences"), trap: value("website") } });
        if (!result.ok) { setMessage("Your request was not saved. Please try again or text us."); return; }
        form.reset(); setMessage("Your waitlist request has been saved. Thank you for your interest.");
      } catch { setMessage("Your request was not saved. Please try again or text us."); }
    }}>
      <Label htmlFor="waitlist-name">Your name</Label><Input id="waitlist-name" name="full_name" required maxLength={200} />
      <Label htmlFor="waitlist-email">Your email</Label><Input id="waitlist-email" name="email" type="email" required maxLength={255} />
      <Label htmlFor="waitlist-phone">Your phone (optional)</Label><Input id="waitlist-phone" name="phone" maxLength={50} />
      <Label htmlFor="waitlist-preferences">Preferences (optional)</Label><Textarea id="waitlist-preferences" name="preferences" maxLength={2000} />
      <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Saving…" : "Join the waitlist"}</Button>
      <p role="status" className="text-sm">{message}</p>
    </form></div></section>;
}
