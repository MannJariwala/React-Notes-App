import React, { useState, useEffect } from "react";

function SearchNote() {
  return (
    <input
      className="bg-blue-100 px-4 py-2 font-bold outline-amber-700 border-blue-600 border-2 focus:scale-110 duration-300"
      type="text"
      placeholder="Search title..."
    />
  );
}

export default SearchNote;
