import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const DelayNode = ({ id, data }) => {
  const [delay, handleDelayChange] = useNodeField(
    id,
    "delay",
    data?.delay || 1000
  );

  return (
    <BaseNode
      title="Delay"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-output` }]}
    >
      <label style={nodeStyles.label}>
        Delay (ms)
        <input
          style={nodeStyles.input}
          type="number"
          value={delay}
          onChange={handleDelayChange}
        />
      </label>
    </BaseNode>
  );
};