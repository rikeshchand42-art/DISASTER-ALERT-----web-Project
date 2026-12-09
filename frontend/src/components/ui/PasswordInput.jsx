import { useState } from "react";
import Input from "./Input";

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <Input {...props} type={visible ? "text" : "password"} />
      <label className="inline-flex w-fit cursor-pointer items-center gap-2 text-xs text-slate-600 select-none">
        <input
          type="checkbox"
          checked={visible}
          onChange={() => setVisible((prev) => !prev)}
          className="h-4 w-4 rounded border-slate-300 accent-alert-600"
        />
        Show password
      </label>
    </div>
  );
}
