import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const ApiNode = ({ id, data }) => {
  const [apiUrl, handleApiUrlChange] = useNodeField(
    id,
    "apiUrl",
    data?.apiUrl || ""
  );

  return (
    <BaseNode
      title="API"
      inputs={[{ id: `${id}-request` }]}
      outputs={[{ id: `${id}-response` }]}
    >
      <label style={nodeStyles.label}>
        API URL
        <input
          style={nodeStyles.input}
          type="text"
          placeholder="https://api.example.com"
          value={apiUrl}
          onChange={handleApiUrlChange}
        />
      </label>
    </BaseNode>
  );
};