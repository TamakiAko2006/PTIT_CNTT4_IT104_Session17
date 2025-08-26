import React, { useState } from "react";

export default function Checkbox() {
  const [hobbies, setHobbies] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;

    if (checked) {
      setHobbies((prev) => [...prev, value]);
    } else {
      setHobbies((prev) => prev.filter((hobby) => hobby !== value));
    }
  };

  return (
    <div>
      <p>Sở thích: {hobbies.join(", ") || "Chưa chọn"}</p>

      <label>
        <input
          type="checkbox"
          value="Đi chơi"
          checked={hobbies.includes("Đi chơi")}
          onChange={handleChange}
        />
        Đi chơi
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          value="Code"
          checked={hobbies.includes("Code")}
          onChange={handleChange}
        />
        Code
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          value="Bơi lội"
          checked={hobbies.includes("Bơi lội")}
          onChange={handleChange}
        />
        Bơi lội
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          value="Nhảy dây"
          checked={hobbies.includes("Nhảy dây")}
          onChange={handleChange}
        />
        Nhảy dây
      </label>
    </div>
  );
}
