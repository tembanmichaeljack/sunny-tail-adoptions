import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { submitOrder } from "@/lib/enquiries.functions";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { puppies } from "@/data/puppies";


export function OrderForm({ puppyId, compact = false }: { puppyId?: string; compact?: boolean }) {
  const send = useServerFn(submitOrder);
  const mutation = useMutation({ mutationFn: send });
  const [confirmation, setConfirmation] = useState("");
  const [selected, setSelected] = useState(puppyId ?? "");
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className={compact ? "space-y-4" : "space-y-5"}
      onSubmit={async (event) => {
        event.preventDefault();
        if (submitting) return;
        const form = event.currentTarget;
        const fd = new FormData(form);
        const value = (key: string) => String(fd.get(key) ?? "").trim();
        setSubmitting(true); setConfirmation("");
        try {
          const result = await mutation.mutateAsync({ data: {
            full_name: value("name"), email: value("email"), phone: value("phone"), city_state: value("city"),
            puppy_id: selected, delivery_method: value("delivery") as "pickup" | "ground" | "flight", notes: value("notes"), trap: value("website"),
          } });
          if (!result.ok) throw new Error("Not saved");
        } catch {
          toast.error("Something went wrong", { description: "Your request wasn't saved. Please try again or text us." });
          setSubmitting(false); return;
        }
        setSubmitting(false);
        setConfirmation("Your order request has been saved. We will contact you to confirm availability.");
        toast.success("Order request received", {
          description: "Your request is saved. We will contact you to confirm availability.",
        });
        form.reset();
        setSelected(puppyId ?? "");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`name-${puppyId ?? "general"}`}>Full name</Label>
          <Input id={`name-${puppyId ?? "general"}`} name="name" required placeholder="Jane Miller" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`email-${puppyId ?? "general"}`}>Email</Label>
          <Input
            id={`email-${puppyId ?? "general"}`}
            name="email"
            type="email"
            required
            placeholder="jane@email.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`phone-${puppyId ?? "general"}`}>Phone</Label>
          <Input id={`phone-${puppyId ?? "general"}`} name="phone" placeholder="+1 (555) 000-0000" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`city-${puppyId ?? "general"}`}>City & state</Label>
          <Input id={`city-${puppyId ?? "general"}`} name="city" placeholder="Portland, OR" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`puppy-${puppyId ?? "general"}`}>Puppy of interest</Label>
          <Select value={selected} onValueChange={setSelected} name="puppy">
            <SelectTrigger id={`puppy-${puppyId ?? "general"}`}>
              <SelectValue placeholder="Choose a puppy" />
            </SelectTrigger>
            <SelectContent>
              {puppies.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name} — {p.sex}, {p.age}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`delivery-${puppyId ?? "general"}`}>Pickup or delivery</Label>
          <Select defaultValue="pickup" name="delivery">
            <SelectTrigger id={`delivery-${puppyId ?? "general"}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pickup">Pickup at the kennel</SelectItem>
              <SelectItem value="ground">Ground delivery</SelectItem>
              <SelectItem value="flight">Flight nanny</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`notes-${puppyId ?? "general"}`}>Tell us about your home</Label>
        <Textarea
          id={`notes-${puppyId ?? "general"}`}
          name="notes"
          rows={compact ? 3 : 4}
          placeholder="Yard, other pets, children, work schedule, preferred pickup date…"
        />
      </div>

      <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <p role="status" className="text-sm">{confirmation}</p>
      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Saving…" : "Submit order request"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No payment now — we confirm availability first.
      </p>
    </form>
  );
}
