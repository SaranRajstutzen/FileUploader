import React from "react";
import Spinner from "./Spinner";
import { X } from "lucide-react";

export default function FilePreviewItem({ fileObj, onRemove, onRetry }) {
  const { id, file, previewUrl, status } = fileObj;
  return (
    <div className="flex items-center justify-between bg-gray-100 p-2 rounded-md mb-2">
      <div className="flex items-center gap-2">
        {file.type.startsWith("image/") ? (
          <img
            src={previewUrl}
            alt={file.name}
            className="w-12 h-12 object-cover rounded"
          />
        ) : (
          <span className="text-2xl">📄</span>
        )}
        <div>
          <p className="font-medium text-sm">{file.name}</p>
          <p className="text-xs text-gray-500">
            {(file.size / 1024).toFixed(1)} KB
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {status === "uploading" && <Spinner />}
        {status === "success" && <span className="text-green-600">✅</span>}
        {status === "error" && (
          <button
            onClick={() => onRetry(id)}
            className="text-red-500 text-xs underline"
          >
            Retry
          </button>
        )}
        <button
          onClick={() => onRemove(id)}
          className="text-gray-500 hover:text-red-600"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
