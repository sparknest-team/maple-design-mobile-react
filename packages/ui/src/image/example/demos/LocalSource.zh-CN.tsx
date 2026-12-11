import { useEffect, useState } from "react";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#e6f4e8"/><path d="M20 92h83V29h117" fill="none" stroke="#276251" stroke-width="8"/><circle cx="220" cy="29" r="8" fill="#276251"/></svg>',
);

export default function LocalSource() {
  const [localImage, setLocalImage] = useState<{ url: string; name: string }>();
  useEffect(() => {
    if (!localImage) return;
    return () => URL.revokeObjectURL(localImage.url);
  }, [localImage]);

  const src = localImage?.url ?? map;
  const label = localImage?.name ?? "公园路线图";
  return (
    <section>
      <label>选择本地图片 <input type="file" accept="image/*" onChange={event => {
            const file = event.currentTarget.files?.[0];
            setLocalImage(file ? { url: URL.createObjectURL(file), name: file.name } : undefined);
          }} /></label>
      <MpImage src={src} alt={label} width={200} height={125} objectFit="contain" previewedImgProps={{ alt: label }} />
    </section>
  );
}
