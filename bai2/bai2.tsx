import React, { useState } from "react";

export default function ColorForm() {
  const [color, setColor] = useState("");
  const [submittedColor, setSubmittedColor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setSubmittedColor(color); 
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80 text-center"
      >
        <h2 className="text-xl font-bold mb-4">Nhập Màu Sắc</h2>

        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          placeholder="Ví dụ: red hoặc #ff0000"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Gửi
        </button>
      </form>

      {submittedColor && (
        <div className="mt-6 text-center">
          <p className="mb-2 font-semibold">
            Mã màu bạn vừa nhập: <span>{submittedColor}</span>
          </p>
          <div
            className="w-20 h-20 rounded shadow-md mx-auto"
            style={{ backgroundColor: submittedColor }}
          ></div>
        </div>
      )}
    </div>
  );
}