import "@maple-design/ui-react/style";

export default function TypographyExample() {
  return (
    <div className="demo mp-px-16 mp-py-16">
      <div className="mp-text-1 mp-mb-8">mp-text-1 Primary text</div>
      <div className="mp-text-2 mp-mb-8">mp-text-2 Secondary</div>
      <div className="mp-text-3 mp-mb-8">mp-text-3 Supporting</div>
      <div className="mp-text-4">mp-text-4 Subtle</div>
      <div className="mp-text-3 mp-mt-24">
        For PC typography utilities see Cedar Typography; Mobile uses tokens / Atomic CSS.
      </div>
    </div>
  );
}
