import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const MathNode = ({ id, data }) => {
  const [operation, handleOperationChange] = useNodeField(
    id,
    "operation",
    data?.operation || "Add"
  );

  return (
    <BaseNode
      title="Math"
      inputs={[
        { id: `${id}-a` },
        { id: `${id}-b` },
      ]}
      outputs={[
        { id: `${id}-result` },
      ]}
    >
      <label style={nodeStyles.label}>
        Operation
        <select
          style={nodeStyles.select}
          value={operation}
          onChange={handleOperationChange}
        >
          <option>Add</option>
          <option>Subtract</option>
          <option>Multiply</option>
          <option>Divide</option>
        </select>
      </label>
    </BaseNode>
  );
};