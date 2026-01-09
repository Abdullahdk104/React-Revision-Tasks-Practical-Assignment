import React from "react";

function StudentCard({ name, rollNumber, batch, favoriteLanguage }) {
  return (
    <div className="border rounded p-4 mb-4 bg-gray-150 shadow-md">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p>Roll No: {rollNumber}</p>
      <p>Batch: {batch}</p>
      <p>Favorite Language: {favoriteLanguage}</p>
    </div>
  );
}

export default StudentCard;
