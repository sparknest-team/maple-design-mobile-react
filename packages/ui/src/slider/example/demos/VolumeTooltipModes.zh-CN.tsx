export default function VolumeTooltipModes() {
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div>
        <p>专注或拖动时显示</p>
        <MpSlider ariaLabel="播放音量" defaultValue={35}
          formatTooltip={volume => volume + "%"} />
      </div>
      <div>
        <p>始终显示</p>
        <MpSlider ariaLabel="预览音量" defaultValue={60} showTooltip="always"
          formatTooltip={volume => volume + "%"} />
      </div>
      <div>
        <p>滑块内显示数值</p>
        <MpSlider ariaLabel="录音音量" defaultValue={25} showTooltip={false}
          activeColor="#006f73" thumbSize={30}
          renderButton={({ currentValue }) => (
            <span style={{ display: "grid", placeItems: "center", width: 30, height: 30,
              borderRadius: "50%", border: "1px solid currentColor", background: "Canvas" }}>
              {currentValue}
            </span>
          )} />
      </div>
    </div>
  );
}
