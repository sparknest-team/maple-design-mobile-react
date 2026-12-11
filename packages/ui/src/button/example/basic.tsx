import { Button, semanticStatuses } from "../../index";
export default function BasicDemo() {
  return (
    <div className="demo-row">
      {semanticStatuses.map((status) => (
        <Button key={status} status={status}>
          {status}
        </Button>
      ))}
    </div>
  );
}
