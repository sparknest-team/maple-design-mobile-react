import "@maple-design/ui-react/style";
import "@maple-design/ui-react/utilities/style";

export default function TypographyExample() {
  return (
    <div className="demo mp-px-16 mp-py-16" style={{ padding: 16 }}>
      <div className="mp-content-primary mp-mb-8" style={{ marginBottom: 8 }}>mp-content-primary 主文案</div>
      <div className="mp-content-secondary mp-mb-8" style={{ marginBottom: 8 }}>mp-content-secondary 次级</div>
      <div className="mp-content-tertiary mp-mb-8" style={{ marginBottom: 8 }}>mp-content-tertiary 辅助</div>
      <div className="mp-content-decorative">mp-content-decorative 弱化</div>
      <div className="mp-content-tertiary mp-mt-24" style={{ marginTop: 24 }}>
        PC 排版工具类见 Cedar Typography；Mobile 用 token / 原子化 CSS。
      </div>
    </div>
  );
}
