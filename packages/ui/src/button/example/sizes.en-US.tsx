const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return (
    <MpSpace direction="column" size={16}>
      {sizes.map((size) => (
        <MpSpace key={size} align="center" wrap size={12}>
          <span>{size}</span>
          <MpInput
            size={size}
            aria-label={`Input ${size}`}
            placeholder="Input"
            style={{ width: 140 }}
          />
          <MpButton size={size}>Button</MpButton>
          <MpButton size={size} icon={<MIconSearch />}>
            Search
          </MpButton>
        </MpSpace>
      ))}
    </MpSpace>
  );
}
