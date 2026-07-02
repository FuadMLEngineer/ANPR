import React, { useState } from "react";

type PasswordInputProps = {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  value,
  onChange,
}) => {
  const [show, setShow] = useState(false);

  return (
    <div style={{ marginBottom: "12px" }}>
      <label style={{ display: "block", marginBottom: "6px" }}>{label}</label>

      <div style={{ display: "flex", gap: "6px" }}>
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          style={{
            flex: 1,
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            background: "#f3f3f3",
            cursor: "pointer",
          }}
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
