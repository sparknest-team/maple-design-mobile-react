const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function MentionWithPrefixes() {
  return (
    <MpSpace direction="column" size="lg" style={{ width: "100%" }}>
      <MpMention options={options} placeholder="input @" aria-label="input @" />
      <MpMention
        options={options}
        prefix="#"
        placeholder="input #"
        aria-label="input #"
      />
      <MpMention
        options={options}
        prefix="$"
        placeholder="input $"
        aria-label="input $"
      />
    </MpSpace>
  );
}
