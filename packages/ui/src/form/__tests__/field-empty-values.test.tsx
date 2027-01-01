import { createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { AutoComplete } from "../../auto-complete";
import { InputTag } from "../../input-tag";
import { Mention } from "../../mention";
import { PeopleSelect } from "../../people-select";
import { VerificationCode } from "../../verification-code";
import { Cascader } from "../../cascader";
import { Rate } from "../../rate";
import { Slider } from "../../slider";
import { Upload, type UploadFileItem } from "../../upload";
import { Checkbox } from "../../checkbox";
import { Radio } from "../../radio";
import { Switch } from "../../switch";
import { InputNumber } from "../../input-number";
import { Search } from "../../search";
import { Select } from "../../select";
import { Textarea } from "../../textarea";
import { Form, type FormInstance } from "../index";

afterEach(cleanup);

const pendingFiles: UploadFileItem[] = [{ uid: "pending", name: "Pending.csv", status: "success", percent: 100 }];

it.each([
  ["direct Select", "unassigned", () => <Select editMode="direct" value="unassigned" emptyValues={["unassigned"]} />],
  ["Select with a popup editor", "unassigned", () => <Select editMode="popup" value="unassigned" emptyValues={["unassigned"]} />],
  ["Textarea", "unassigned", () => <Textarea value="unassigned" emptyValues={["unassigned"]} />],
  ["InputNumber", 0, () => <InputNumber value={0} emptyValues={[0]} />],
  ["Search", "unassigned", () => <Search value="unassigned" emptyValues={["unassigned"]} fields={[{value:"code",label:"Code"}]} />],
  ["Checkbox", false, () => <Checkbox checked={false} emptyValues={[false]} />],
  ["Checkbox.Group", [], () => <Checkbox.Group value={[]} emptyValues={[false]}><Checkbox value="email" /></Checkbox.Group>],
  ["Radio", 0, () => <Radio checked={0} value={1} emptyValues={[0]} />],
  ["Radio.Group", 0, () => <Radio.Group value={0} emptyValues={[0]}><Radio value={1} emptyValues={[1]} /></Radio.Group>],
  ["Radio.Group with an open popup", 0, () => <Radio.Group value={0} emptyValues={[0]} editMode="popup" open><Radio value={1} emptyValues={[1]} /></Radio.Group>],
  ["Switch", false, () => <Switch value={false} emptyValues={[false]} />],
  ["direct AutoComplete", "unassigned", () => <AutoComplete value="unassigned" emptyValues={["unassigned"]} editMode="direct" />],
  ["AutoComplete with a closed popup", "unassigned", () => <AutoComplete value="unassigned" emptyValues={["unassigned"]} editMode="popup" />],
  ["direct Mention", "unassigned", () => <Mention value="unassigned" emptyValues={["unassigned"]} editMode="direct" />],
  ["Mention with an open popup", "unassigned", () => <Mention value="unassigned" emptyValues={["unassigned"]} editMode="popup" open />],
  ["InputTag", "unassigned", () => <InputTag multiple={false} value="unassigned" emptyValues={["unassigned"]} />],
  ["PeopleSelect in readPretty mode", "unassigned", () => <PeopleSelect readPretty value="unassigned" emptyValues={["unassigned"]} />],
  ["VerificationCode", "000000", () => <VerificationCode value="000000" emptyValues={["000000"]} />],
  ["Cascader", 0, () => <Cascader value={0} emptyValues={[0]} />],
  ["Slider with a numeric input", 0, () => <Slider value={0} emptyValues={[0]} editMode="direct" showInput />],
  ["Rate with a closed popup", 0, () => <Rate value={0} emptyValues={[0]} editMode="popup" />],
  ["direct Upload", pendingFiles, () => <Upload value={pendingFiles} emptyValues={[pendingFiles]} editMode="direct" />],
  ["Upload with an open popup", pendingFiles, () => <Upload value={pendingFiles} emptyValues={[pendingFiles]} editMode="popup" open />],
] as const)("validates %s using its field empty values", async (_, value, renderField) => {
  const ref = createRef<FormInstance>();
  render(
    <Form ref={ref} model={{ value }} emptyValues={[null]}>
      <Form.Item field="value" label="Selection" required emptyValues={[""]}>
        {renderField()}
      </Form.Item>
    </Form>,
  );
  await act(async () => {
    expect(await ref.current?.validate()).toMatchObject({ value: { value, isRequiredError: true } });
  });
});

it("accepts unchecked false when the Switch policy only treats null as empty", async () => {
  const ref = createRef<FormInstance>();
  render(
    <Form ref={ref} model={{ value: false }}>
      <Form.Item field="value" label="Notifications" required emptyValues={[false]}>
        <Switch value={false} emptyValues={[null]} />
      </Form.Item>
    </Form>,
  );
  await act(async () => {
    expect(await ref.current?.validate()).toBeUndefined();
  });
});
