"use client";
import { Button } from "@/app/_components/ui/button";
import { createStripeCheckout } from "../_actions/create-stripe-checkout";
import { loadStripe } from "@stripe/stripe-js";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";

const AquirePlanButton = ({ priceId }: { priceId: string }) => {
  const { user } = useUser();
  if (!user) {
    return null;
  }

  const handleAcquiredPlanName = () => {
    if (
      priceId === process.env.NEXT_PUBLIC_STRIPE_ESSENTIALS_PRICE_ID &&
      user.publicMetadata.subscriptionPlan === "essential"
    ) {
      return "Gerenciar Plano";
    }
    if (
      priceId === process.env.NEXT_PUBLIC_STRIPE_PROFESSIONAL_PRICE_ID &&
      user.publicMetadata.subscriptionPlan === "professional"
    ) {
      return "Gerenciar Plano";
    }
    return "Adquirir Plano";
  };

  const handleAcquirePlanClick = async () => {
    const { sessionId } = await createStripeCheckout(priceId);
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      throw new Error("Stripe public key not set");
    }
    const stripe = await loadStripe(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    );
    if (!stripe) {
      throw new Error("Failed to load stripe");
    }
    await stripe.redirectToCheckout({ sessionId });
  };

  if (!process.env.NEXT_PUBLIC_STRIPE_CUSTOMER_PORTAL_URL) {
    throw new Error("Stripe customer portal URL not set");
  }

  if (handleAcquiredPlanName() === "Gerenciar Plano") {
    return (
      <Button className="w-full rounded-full font-bold" variant="link">
        <Link
          href={`${process.env.NEXT_PUBLIC_STRIPE_CUSTOMER_PORTAL_URL}?prefilled_email=${user.emailAddresses[0].emailAddress}`}
        >
          Gerenciar Plano
        </Link>
      </Button>
    );
  }

  return (
    <Button
      className="w-full rounded-full font-bold"
      onClick={handleAcquirePlanClick}
    >
      {handleAcquiredPlanName()}
    </Button>
  );
};

export default AquirePlanButton;
