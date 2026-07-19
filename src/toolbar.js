// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div style={{ padding: "10px" }}>
      <div
        style={{
          display: "flex",
          gap: 12,
          padding: 18,
          background: "#fff",
          borderBottom: "1px solid #E5E7EB",
          boxShadow: "0 2px 12px rgba(0,0,0,.05)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="image" label="Image" />
        <DraggableNode type="email" label="Email" />
        <DraggableNode type="api" label="API" />
        <DraggableNode type="math" label="Math" />
        <DraggableNode type="delay" label="Delay" />
      </div>
    </div>
  );
};
