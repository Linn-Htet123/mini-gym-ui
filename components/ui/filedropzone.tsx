/* eslint-disable no-undef */
"use client";

import React from "react";

interface FileDropZoneProps {
  file: File | null;
  onChange: (file: File | null) => void;
}

const FileDropZone: React.FC<FileDropZoneProps> = ({ file, onChange }) => {
  return (
    <div className="flex flex-col space-y-2">
      <label
        htmlFor="file-upload"
        className="bg-blue-50 hover:bg-blue-100 cursor-pointer  text-muted-foreground px-4 py-2 rounded-md border border-border flex items-center justify-center gap-2 text-sm font-medium"
      >
        {file ? "Change Screenshot" : "Upload Screenshot"}
        {file && (
          <span className="ml-2 text-xs text-muted-foreground truncate max-w-[150px]">
            {file.name}
          </span>
        )}
      </label>
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />

      {file && (
        <img
          src={window.URL.createObjectURL(file)}
          alt="Preview"
          className="mt-2 max-h-40 rounded-md object-contain"
        />
      )}
    </div>
  );
};

export default FileDropZone;
