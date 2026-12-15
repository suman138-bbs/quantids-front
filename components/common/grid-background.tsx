export default function GridBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      {/* Gradient Glow */}
      <div className="absolute left-[-10%] top-[5%] h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="absolute right-[-10%] top-[20%] h-[350px] w-[350px] rounded-full bg-secondary/10 blur-[120px]" />

      <div className="absolute bottom-[-10%] left-[20%] h-[300px] w-[300px] rounded-full bg-accent/20 blur-[100px]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  );
}