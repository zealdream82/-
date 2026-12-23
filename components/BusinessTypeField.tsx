"use client";

import { useState } from "react";
import { BUSINESS_TYPES } from "@/lib/leads";
import Options from "./Options";

export default function BusinessTypeField() {
  const [selected, setSelected] = useState([BUSINESS_TYPES[0]]);
  return (
    <div className="field">
      <label>업종</label>
      <Options options={BUSINESS_TYPES} selected={selected} onChange={setSelected} />
      <input type="hidden" name="business_type" value={selected[0]} />
    </div>
  );
}
