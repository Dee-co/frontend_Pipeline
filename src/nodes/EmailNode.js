import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const EmailNode = ({ id, data }) => {
  const [email, handleEmailChange] = useNodeField(
    id,
    "email",
    data?.email || ""
  );

  return (
    <BaseNode
      title="Email"
      inputs={[{ id: `${id}-message` }]}
      outputs={[{ id: `${id}-status` }]}
    >
      <label style={nodeStyles.label}>
        Email
        <input
          style={nodeStyles.input}
          type="email"
          placeholder="abc@gmail.com"
          value={email}
          onChange={handleEmailChange}
        />
      </label>
    </BaseNode>
  );
};