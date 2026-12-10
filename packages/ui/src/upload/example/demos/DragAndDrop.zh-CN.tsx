
export default function DragAndDrop() {
  return <MpUpload aria-label="图片附件" draggable multiple accept="image/*" listType="picture"
    autoUpload={false} />;
}
