import React, { useState, useCallback, useEffect, useRef } from 'react';

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="w-full max-w-xl mx-auto shadow-md rounded-xl p-6 my-8 bg-[#1e2230] text-orange-500">
      {/* Top Input & Copy Button Row */}
      <div className="flex shadow rounded-lg overflow-hidden mb-6 bg-white">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-2 px-4 text-[#ff7235] text-lg font-medium select-all"
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="outline-none bg-[#1d4ed8] text-white px-6 py-2 shrink-0 font-medium hover:bg-blue-700 transition-colors active:bg-blue-800"
        >
          copy
        </button>
      </div>

      {/* Bottom Controls Row */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm md:text-base font-medium">
        {/* Length Slider */}
        <div className="flex items-center gap-x-2">
          <input 
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer accent-blue-600 h-2 bg-gray-600 rounded-lg appearance-none"
            onChange={(e) => {setLength(parseInt(e.target.value))}}
          />
          <label>Length ({length})</label>
        </div>

        {/* Numbers Checkbox */}
        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            id="numberInput"
            className="w-4 h-4 accent-blue-600 cursor-pointer"
            onChange={() => {
                setNumberAllowed((prev) => !prev);
            }}
          />
          <label htmlFor="numberInput" className="cursor-pointer">Numbers</label>
        </div>

        {/* Characters Checkbox */}
        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={charAllowed}
            id="characterInput"
            className="w-4 h-4 accent-blue-600 cursor-pointer"
            onChange={() => {
                setCharAllowed((prev) => !prev);
            }}
          />
          <label htmlFor="characterInput" className="cursor-pointer">Characters</label>
        </div>
      </div>
    </div>
  );
}
