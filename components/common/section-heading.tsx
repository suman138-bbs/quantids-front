interface Props {
  badge: string;
  title: string;
  highlight?: string;
  description: string;
}

export default function SectionHeading({
  badge,
  title,
  highlight,
  description,
}: Props) {
  return (
    <div className="mb-16 text-center">
      <span className="rounded-full bg-accent px-5 py-2 text-sm font-semibold">
        {badge}
      </span>

      <h2 className="mt-6 font-heading text-4xl font-bold leading-tight md:text-5xl">
        {title}

        {highlight && (
          <span className="text-primary">
            {" "}
            {highlight}
          </span>
        )}
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}