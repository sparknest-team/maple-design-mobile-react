const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return (
    <MpSpace direction="column" size={16}>
      {sizes.map((size) => (
        <MpSpace key={size} align="center" wrap size={12}>
          <span>{size}</span>
          <MpInput
            size={size}
            aria-label={`输入框 ${size}`}
            placeholder="输入框"
            style={{ width: 140 }}
          />
          <MpButton size={size}>按钮</MpButton>
          <MpButton size={size} icon={<MIconSearch />}>
            搜索
          </MpButton>
        </MpSpace>
      ))}
    </MpSpace>
  );
}
