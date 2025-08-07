import React, { useState } from "react";
import ProjectModal from "./components/ProjectModal";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-10">
      <button
        onClick={() => setOpen(true)}
        className="rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
      >
        Click Here
      </button>

      {open && <ProjectModal onClose={() => setOpen(false)} />}
    </div>
  );
}

export default App;
