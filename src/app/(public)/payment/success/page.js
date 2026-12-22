"use client";

import { Suspense, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Receipt,
} from "lucide-react";
import RequireAuth from "@/components/auth/RequireAuth";
import StepIndicator from "@/components/checkout/StepIndicator";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";
import LottieAnimation from "@/components/ui/LottieAnimation";
import { getPaymentSession } from "@/services/payments.service";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT, formatDateTime } from "@/lib/format";
import { successCheckLottie } from "@/lib/lottieAnimations";
import { useMotionSafe } from "@/hooks/useMotionSafe";

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const motionSafe = useMotionSafe();
  const celebratedRef = useRef(false);

  const sessionId = searchParams?.get("session_id") || "";

  const sessionQuery = useQuery({
    queryKey: queryKeys.paymentSession(sessionId),
    queryFn: () => getPaymentSession(sessionId),
    enabled: Boolean(sessionId),
    retry: 1,
  });

  const data = sessionQuery.data;
  const isVerifiedPaid =
    data?.status === "paid" && data?.paymentStatus === "Paid";

  useEffect(() => {
    if (data?.status === "failed") {
      router.replace("/payment/fail");
    }
  }, [data?.status, router]);

  useEffect(() => {
    if (!isVerifiedPaid) return;
    queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    queryClient.invalidateQueries({ queryKey: queryKeys.customerOverview });
    queryClient.invalidateQueries({ queryKey: ["my-orders"] });

    if (motionSafe && !celebratedRef.current) {
      celebratedRef.current = true;
      import("canvas-confetti").then(({ default: confetti }) => {
        confetti({
          particleCount: 85,
          spread: 72,
          origin: { y: 0.6 },
          colors: ["#14532d", "#f97316", "#6ccf8e"],
        });
      });
    }
  }, [isVerifiedPaid, motionSafe, queryClient]);

  if (!sessionId) {
    return (
      <div className="container-page py-16">
        <ErrorState
          title="Missing payment session"
          message="We could not verify a payment session from this link. Check your order history for confirmation."
          actionLabel="View My Orders"
          actionHref="/dashboard/customer/orders"
        />
      </div>
    );
  }

  if (sessionQuery.isLoading) {
    return (
      <div className="container-page py-12">
        <StepIndicator current={3} className="mb-10" />
        <Card className="mx-auto max-w-xl space-y-5 p-8 text-center">
          <Skeleton className="mx-auto size-24 rounded-full" />
          <Skeleton className="mx-auto h-8 w-64" />
          <Skeleton className="mx-auto h-4 w-80" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </Card>
      </div>
    );
  }

  if (sessionQuery.isError || !data) {
    return (
      <div className="container-page py-16">
        <ErrorState
          title="Payment verification failed"
          message={
            sessionQuery.error?.message ||
            "We could not verify your payment status with the server right now."
          }
          onRetry={sessionQuery.refetch}
          actionLabel="View My Orders"
          actionHref="/dashboard/customer/orders"
        />
      </div>
    );
  }

  const order = data.order;

  return (
    <div className="container-page py-12">
      <StepIndicator current={3} className="mb-10" />

      <Card className="mx-auto max-w-2xl space-y-6 p-6 sm:p-10 text-center">
        {isVerifiedPaid ? (
          <>
            <div className="relative mx-auto flex size-28 items-center justify-center">
              <LottieAnimation
                animationData={successCheckLottie}
                loop={false}
                className="absolute inset-0 size-28"
              />
              <span className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift">
                <CheckCircle2 className="size-9" aria-hidden="true" />
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-center gap-2">
                <StatusBadge status="Paid" />
                {order?.orderStatus && <StatusBadge status={order.orderStatus} />}
              </div>
              <h1 className="text-display-md text-foreground">
                Payment Verified &amp; Confirmed
              </h1>
              <p className="text-sm text-muted">
                Your Stripe payment has been verified by MeraMart and your order
                is now with{" "}
                <strong className="text-foreground">
                  {order?.store?.name || "the store"}
                </strong>
                .
              </p>
            </div>
          </>
        ) : data.status === "failed" ? (
          <>
            <span className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-danger/12 text-danger">
              <AlertTriangle className="size-8" aria-hidden="true" />
            </span>
            <div className="space-y-2">
              <StatusBadge status="Cancelled" />
              <h1 className="text-display-md text-foreground">
                Payment was not completed
              </h1>
              <p className="text-sm text-muted">
                Stripe reported this session as expired or unsuccessful. No paid
                order was confirmed.
              </p>
            </div>
          </>
        ) : (
          <>
            <span className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-accent-soft text-accent-text">
              <Clock className="size-8" aria-hidden="true" />
            </span>
            <div className="space-y-2">
              <StatusBadge status="Unpaid" />
              <h1 className="text-display-md text-foreground">
                Payment still processing
              </h1>
              <p className="text-sm text-muted">
                Stripe has not finalized this payment yet. Refresh in a few
                seconds to confirm.
              </p>
            </div>
          </>
        )}

        {order && (
          <div className="grid gap-4 rounded-2xl border border-border bg-elevated/60 p-5 text-left text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted">Order Number</p>
              <p className="font-mono font-bold text-foreground">
                {order.orderNumber}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Total Amount</p>
              <p className="font-display text-lg font-bold text-primary tabular-nums">
                {formatBDT(order.total)}
              </p>
            </div>
            {data.transaction?.transactionId && (
              <div className="sm:col-span-2">
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Receipt className="size-3.5" aria-hidden="true" />
                  Transaction Reference
                </p>
                <p className="break-all font-mono text-xs font-semibold text-foreground">
                  {data.transaction.transactionId}
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-muted">Date</p>
              <p className="font-medium text-foreground">
                {formatDateTime(order.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Payment Method</p>
              <p className="font-medium text-foreground">
                {order.paymentMethod}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {!isVerifiedPaid && (
            <Button variant="outline" onClick={() => sessionQuery.refetch()}>
              Re-check Status
            </Button>
          )}
          <Button href="/dashboard/customer/orders" variant="primary" size="lg">
            <span>View My Orders</span>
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

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={null}>
      <RequireAuth>
        <PaymentSuccessContent />
      </RequireAuth>
    </Suspense>
  );
}
