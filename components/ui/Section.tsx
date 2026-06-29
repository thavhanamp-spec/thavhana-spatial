interface Props {
  children: React.ReactNode;
  background?: "white" | "slate";
}

export default function Section({
  children,
  background = "white",
}: Props) {
  return (
    <section
      className={`py-24 ${
        background === "white"
          ? "bg-white"
          : "bg-slate-50"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        {children}
      </div>
    </section>
  );
}