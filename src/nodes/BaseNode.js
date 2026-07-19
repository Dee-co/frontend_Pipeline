import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
  width = 320,
  minHeight = 180,
}) => {
  return (
    <div
      style={{
        width,
        minHeight,
        background: "#fff",
        borderRadius: 16,
        border: "1px solid #E5E7EB",
        overflow: "hidden",
        boxShadow: "0 12px 30px rgba(0,0,0,.08)",
        position: "relative",
        transition: "all .2s ease",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "14px 20px",
          background: "linear-gradient(135deg,#2563EB,#4F46E5)",
          color: "#fff",
          fontWeight: 700,
          fontSize: 17,
          letterSpacing: ".3px",
        }}
      >
        {title} Node
      </div>

      {/* Body */}
      <div
        style={{
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {children}
      </div>

      {/* Input Handles */}
      {inputs.map((item, index) => (
        <Handle
          key={item.id}
          type="target"
          position={Position.Left}
          id={item.id}
          style={{
            width: 12,
            height: 12,
            background: "#2563EB",
            border: "2px solid white",
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
          }}
        />
      ))}

      {inputs.map((item, index) => (
        <span
          key={item.id + "-label"}
          style={{
            position: "absolute",
            left: 28,
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            transform: "translateY(-50%)",
            fontSize: 11,
            color: "#64748B",
          }}
        >
          {item.label}
        </span>
      ))}

      {/* Output Handles */}
      {outputs.map((item, index) => (
        <Handle
          key={item.id}
          type="source"
          position={Position.Right}
          id={item.id}
          style={{
            width: 12,
            height: 12,
            background: "#10B981",
            border: "2px solid #fff",
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
          }}
        />
      ))}
    </div>
  );
};
