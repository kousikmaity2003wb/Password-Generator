import { useState } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);

  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);

  const generatePassword = () => {
    let chars = "";

    if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()_+";

    if (!chars) {
      alert("Select at least one option!");
      return;
    }

    let newPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(
        Math.random() * chars.length
      );

      newPassword += chars[randomIndex];
    }

    setPassword(newPassword);
  };

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    alert("Password Copied!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center mb-6">
          Password Generator
        </h1>

        <div className="flex gap-2 mb-5">
          <input
            value={password}
            readOnly
            placeholder="Your password"
            className="w-full border p-3 rounded-lg"
          />

          <button
            onClick={copyPassword}
            className="bg-indigo-600 text-white px-4 rounded-lg"
          >
            Copy
          </button>
        </div>

        <label className="font-semibold">
          Password Length: {length}
        </label>

        <input
          type="range"
          min="6"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full my-4 accent-indigo-600"
        />

        <div className="space-y-3 mb-6">

          <label className="flex gap-3">
            <input type="checkbox" checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)} />
            Uppercase Letters
          </label>

          <label className="flex gap-3">
            <input type="checkbox" checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)} />
            Lowercase Letters
          </label>

          <label className="flex gap-3">
            <input type="checkbox" checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)} />
            Numbers
          </label>

          <label className="flex gap-3">
            <input type="checkbox" checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)} />
            Symbols
          </label>

        </div>

        <button
          onClick={generatePassword}
          className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700"
        >
          Generate Password
        </button>

      </div>
    </div>
  );
}

export default App;