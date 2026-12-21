import { createServerFn } from "@tanstack/react-start";
import { orderSchema, waitlistSchema } from "./enquiries";

export const submitOrder = createServerFn({ method: "POST" })
  .inputValidator((input) => orderSchema.parse(input))
  .handler(async ({ data }) => {
    const { saveOrder } = await import("./enquiries.server");
    return saveOrder(data);
  });
export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((input) => waitlistSchema.parse(input))
  .handler(async ({ data }) => {
    const { saveWaitlist } = await import("./enquiries.server");
    return saveWaitlist(data);
  });
