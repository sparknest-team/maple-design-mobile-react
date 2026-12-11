
export default function Directory() {
  return (
    <section>
      <p>此示例仅读取本地文件。也可以使用下面的普通多选入口。</p>
      <p>目录选择</p>
      <MpUpload aria-label="选择附件文件夹" directory multiple autoUpload={false} resolveType="file" />
      <p>普通文件多选</p>
      <MpUpload aria-label="选择多个附件" multiple autoUpload={false} resolveType="file" />
    </section>
  );
}
