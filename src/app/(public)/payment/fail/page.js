import { AlertTriangle, ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";

export const metadata = {
  title: "Payment Failed",
};

export default function PaymentFailPage() {
  return (
    <div className="container-page py-16">
      <Card className="mx-auto max-w-xl space-y-6 p-8 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-danger/12 text-danger">
          <AlertTriangle className="size-8" aria-hidden="true" />
        </span>

        <div className="space-y-2">
          <StatusBadge status="Unpaid" />
          <h1 className="text-display-md text-foreground">
            Payment could not be completed
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            Your card payment was declined or interrupted. Your groceries are
            still safe in your cart so you can try again or choose Cash on
            Delivery.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button href="/checkout" variant="primary" size="lg">
            <span>Return to Checkout</span>
            <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
          </Button>
          <Button href="/dashboard/customer/orders" variant="outline" size="lg">
            View My Orders
          </Button>
        </div>
      </Card>
    </div>
  );
}
