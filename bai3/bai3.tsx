import React, { useState } from "react";

export default function BirthdayForm() {
  const [birthday, setBirthday] = useState("");
  const [submittedBirthday, setSubmittedBirthday] = useState(""); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setSubmittedBirthday(birthday);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80 text-center"
      >
        <h2 className="text-xl font-bold mb-4">Nhập Ngày Sinh</h2>

        <input
          type="date"
          value={birthday}
          onChange={(e) => setBirthday(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Gửi
        </button>
      </form>

      {submittedBirthday && (
        <div className="mt-6 text-center">
          <p className="mb-2 font-semibold">
            Ngày sinh của bạn là: <span>{submittedBirthday}</span>
          </p>
        </div>
      )}
    </div>
  );
}