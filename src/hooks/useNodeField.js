import { useState, useEffect } from "react";
import { useStore } from "../store";

export const useNodeField = (id, fieldName, initialValue = "") => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [value, setValue] = useState(initialValue);

  // Save default value when node mounts
  useEffect(() => {
    updateNodeField(id, fieldName, initialValue);
  }, [id, fieldName, initialValue, updateNodeField]);

  const onChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    updateNodeField(id, fieldName, newValue);
  };

  return [value, onChange];
};