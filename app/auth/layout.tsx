export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* LEFT */}
      <div className="hidden bg-primary lg:flex lg:flex-col lg:justify-between p-14 text-white">
        <div>
          <h1 className="text-3xl font-bold">
            Quantids
          </h1>
        </div>

        <div>
          <h2 className="text-6xl font-bold leading-tight">
            Future-ready
            learning for
            ambitious kids.
          </h2>

          <p className="mt-6 text-lg text-white/80">
            English, Math,
            Coding, AI &
            Financial Skills.
          </p>
        </div>

        <p className="text-sm text-white/70">
          Empowering Nepali
          students to compete
          globally.
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
