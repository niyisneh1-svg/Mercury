import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | Mercury",
  description: "Complete your USDC payment securely via Mercury hosted checkout.",
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
