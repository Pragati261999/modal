import React from "react";

function ProjectModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-600 hover:text-black text-xl"
        >
          ×
        </button>

        <h2 className="text-xl font-semibold mb-4">New Project</h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Project name"
            className="w-full border p-2 rounded"
          />
          <textarea
            placeholder="Add a short summary..."
            className="w-full border p-2 rounded"
          />

          <div className="flex flex-wrap gap-2">
            <span className="border px-2 py-1 rounded text-sm">Backlog</span>
            <span className="border px-2 py-1 rounded text-sm">No Priority</span>
            <span className="border px-2 py-1 rounded text-sm">Members</span>
            <span className="border px-2 py-1 rounded text-sm">Start</span>
            <span className="border px-2 py-1 rounded text-sm">Target</span>
            <span className="border px-2 py-1 rounded text-sm">Labels</span>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-md font-medium mb-2">Milestones</h3>
            <input
              type="text"
              placeholder="Milestone name"
              className="w-full border p-2 rounded mb-2"
            />
            <textarea
              placeholder="Add a description..."
              className="w-full border p-2 rounded"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
            >
              Cancel
            </button>
            <button className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
              Create Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
