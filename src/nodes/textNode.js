import { useEffect, useMemo, useRef } from "react";
import { useUpdateNodeInternals } from "reactflow";

import { BaseNode } from "./BaseNode";
import { nodeStyles } from "../styles/nodeStyles";
import { useNodeField } from "../hooks/useNodeField";

export const TextNode = ({ id, data }) => {
  const updateNodeInternals = useUpdateNodeInternals();

  const [currText, handleTextChange] = useNodeField(
    id,
    "text",
    data?.text || "{{input}}"
  );

  const textareaRef = useRef(null);

  // Auto resize textarea
  useEffect(() => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "0px";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  }, [currText]);

  // Find variables like {{name}}
  const variables = useMemo(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

    const matches = [];
    let match;

    while ((match = regex.exec(currText)) !== null) {
      matches.push(match[1]);
    }

    return [...new Set(matches)];
  }, [currText]);

  // Tell ReactFlow that handles changed
  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variables, updateNodeInternals]);

  // Dynamic width
  const nodeWidth = Math.max(
    320,
    Math.min(600, currText.length * 7)
  );

  // Dynamic height
  const nodeHeight = Math.max(
    180,
    textareaRef.current
      ? textareaRef.current.scrollHeight + 110
      : 180
  );

  return (
    <BaseNode
      title="Text"
      width={nodeWidth}
      minHeight={nodeHeight}
      inputs={variables.map((variable) => ({
        id: `${id}-${variable}`,
        label: variable,
      }))}
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
    >
      <label style={nodeStyles.label}>
        Text

        <textarea
          ref={textareaRef}
          style={{
            ...nodeStyles.input,
            minHeight: 90,
            resize: "none",
            overflow: "hidden",
            padding: 12,
          }}
          value={currText}
          onChange={handleTextChange}
          placeholder="Type text..."
        />
      </label>
    </BaseNode>
  );
};