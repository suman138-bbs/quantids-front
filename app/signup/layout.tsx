import SignupLayout from "@/components/signup/signup-layout";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SignupLayout>
      {children}
    </SignupLayout>
  );
}