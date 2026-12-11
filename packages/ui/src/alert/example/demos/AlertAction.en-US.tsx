export default function AlertAction() {
  return (
    <MpAlert
      title="Pride and Prejudice"
      message="I cannot say when or where I first fell in love with you."
      action={
        <MpButton size="xs" status="primary">
          Details
        </MpButton>
      }
    />
  );
}
