import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const OutputNode = ({ id, data }) => {
  const [currName, handleNameChange] = useNodeField(
    id,
    "outputName",
    data?.outputName || id.replace("customOutput-", "output_")
  );

  const [outputType, handleTypeChange] = useNodeField(
    id,
    "outputType",
    data?.outputType || "Text"
  );

  return (
    <BaseNode
      title="Output"
      inputs={[{ id: `${id}-value` }]}
    >
      <label style={nodeStyles.label}>
        Name
        <input
          style={nodeStyles.input}
          value={currName}
          onChange={handleNameChange}
          placeholder="Enter output name"
        />
      </label>

      <label style={nodeStyles.label}>
        Type
        <select
          style={nodeStyles.select}
          value={outputType}
          onChange={handleTypeChange}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};