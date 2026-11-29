import React from "react";
import {TouchableOpacity, ViewStyle} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export default function ButtonIcon({name, size = 24, color = "#000", style, onPress}: {
  name: IconName;
  size?: number;
  color?: string;
  style?: ViewStyle;
  onPress: () => void;
}) {
  return (
      <TouchableOpacity style={[{width: size, height: size}, style]} onPress={onPress}>
        <Ionicons name={name} size={size} color={color}/>
      </TouchableOpacity>
  );
}