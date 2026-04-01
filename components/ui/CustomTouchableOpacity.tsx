import React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";

interface CustomTouchableProps extends TouchableOpacityProps {}
export default function CustomTouchableOpacity({
  style,
  ...props
}: CustomTouchableProps) {
  return (
    <TouchableOpacity
      style={[
        {
          borderColor: "black",
          borderWidth: 1,
          borderRadius: 8,
          paddingHorizontal: 16,
          paddingVertical: 8,
        },
        style,
      ]}
      {...props}
    />
  );
}
