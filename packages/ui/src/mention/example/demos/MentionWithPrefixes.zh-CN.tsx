const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function MentionWithPrefixes() {
  return (
    <MpSpace direction="column" size="lg" style={{ width: "100%" }}>
      <MpMention options={options} placeholder="输入 @" aria-label="输入 @" />
      <MpMention
        options={options}
        prefix="#"
        placeholder="输入 #"
        aria-label="输入 #"
      />
      <MpMention
        options={options}
        prefix="$"
        placeholder="输入 $"
        aria-label="输入 $"
      />
    </MpSpace>
  );
}
