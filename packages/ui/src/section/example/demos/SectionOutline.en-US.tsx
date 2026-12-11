export default function SectionOutline() {
  return (
    <MpSection
      variant="outline"
      showMarker
      headingLevel={3}
      title={<>Release history</>}
      description={<>Changes in the latest release.</>}
    >
      <p>v1.2 · Added project export</p>
    </MpSection>
  );
}
