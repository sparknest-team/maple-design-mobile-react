import "@maple-design/ui-react/style";

export default function TypographyExample() {
  const labels = ["Primary text", "Secondary text", "Supporting text", "Muted text"];
  return (
    <section aria-label="Text hierarchy">
      {labels.map((label, index) => (
        <p key={label} className={`mp-text-${index + 1}`}>
          <code>mp-text-{index + 1}</code> · {label}
        </p>
      ))}
    </section>
  );
}
