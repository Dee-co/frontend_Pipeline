import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const InputNode = ({ id, data }) => {
  const [currName, handleNameChange] = useNodeField(
    id,
    "inputName",
    data?.inputName || id.replace("customInput-", "input_")
  );

  const [inputType, handleTypeChange] = useNodeField(
    id,
    "inputType",
    data?.inputType || "Text"
  );

  return (
    <BaseNode title="Input" outputs={[{ id: `${id}-value` }]}>
      <label style={nodeStyles.label}>
        Name
        <input
          style={nodeStyles.input}
          value={currName}
          onChange={handleNameChange}
          placeholder="Enter node name"
        />
      </label>

      <label style={nodeStyles.label}>
        Type
        <select
          style={nodeStyles.select}
          value={inputType}
          onChange={handleTypeChange}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};