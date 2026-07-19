import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const ImageNode = ({ id, data }) => {
  const [imageUrl, handleImageChange] = useNodeField(
    id,
    "imageUrl",
    data?.imageUrl || ""
  );

  return (
    <BaseNode
      title="Image"
      inputs={[{ id: `${id}-image` }]}
      outputs={[{ id: `${id}-output` }]}
    >
      <label style={nodeStyles.label}>
        Image URL
        <input
          style={nodeStyles.input}
          placeholder="https://image.com/image.png"
          value={imageUrl}
          onChange={handleImageChange}
        />
      </label>
    </BaseNode>
  );
};