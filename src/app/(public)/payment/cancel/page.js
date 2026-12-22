import { ArrowRight, XCircle } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";

export const metadata = {
  title: "Payment Cancelled",
};

export default function PaymentCancelPage() {
  return (
    <div className="container-page py-16">
      <Card className="mx-auto max-w-xl space-y-6 p-8 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-accent-soft text-accent-text">
          <XCircle className="size-8" aria-hidden="true" />
        </span>

        <div className="space-y-2">
          <StatusBadge status="Cancelled" />
          <h1 className="text-display-md text-foreground">
            Checkout was cancelled
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            You cancelled the Stripe payment window and no payment was charged.
            You can revisit your basket anytime or switch to Cash on Delivery.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button href="/dashboard/customer/cart" variant="primary" size="lg">
            <span>Return to Cart</span>
            <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
          </Button>
          <Button href="/shop" variant="outline" size="lg">
            Continue Shopping
          </Button>
        </div>
      </Card>
    </div>
  );
}
