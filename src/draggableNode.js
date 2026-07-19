// draggableNode.js

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        width: 110,
        height: 65,
        borderRadius: 14,
        background: "linear-gradient(135deg,#2563EB,#4F46E5)",
        color: "#fff",
        fontWeight: 600,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "grab",
        boxShadow: "0 8px 18px rgba(37,99,235,.25)",
        transition: ".2s",
      }}
      draggable
    >
      <span style={{ color: "#fff" }}>{label}</span>
    </div>
  );
};
