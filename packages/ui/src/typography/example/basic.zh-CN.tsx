import "@maple-design/ui-react/style";

export default function TypographyExample() {
  const labels = ["主要文字", "次要文字", "辅助文字", "弱化文字"];
  return (
    <section aria-label="文字层级">
      {labels.map((label, index) => (
        <p key={label} className={`mp-text-${index + 1}`}>
          <code>mp-text-{index + 1}</code> · {label}
        </p>
      ))}
    </section>
  );
}
