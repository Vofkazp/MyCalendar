import React, {useEffect, useState} from "react";
import {Pressable, StyleSheet, Text, View, ViewStyle} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

const colors = [
  "#F44336",
  "#E91E63",
  "#9C27B0",
  "#673AB7",
  "#3F51B5",
  "#2196F3",
  "#03A9F4",
  "#009688",
  "#4CAF50",
  "#8BC34A",
  "#FFEB3B",
  "#FF9800",
  "#795548",
  "#607D8B",
  "#ff1818",
  "#0c16ff",
];

export default function ColorPicker({label, name, value, style, checkColor}: {
  label: string,
  name: string,
  value: string,
  style?: ViewStyle,
  checkColor: (name: string, value: string, status: boolean) => void,
}) {
  const [selectedColor, setSelectedColor] = useState(value || "#F44336");

  useEffect(() => {
    setSelectedColor(value);
  }, [value]);

  const selectColor = (color: string) => {
    setSelectedColor(color);
    checkColor(name, color, true);
  }
  return (
      <View style={[styles.inputBlock, style]}>
        <Text style={styles.inputTitle}>{label}</Text>
        <View style={styles.viewBox}>
          {colors.map((color) => (
              <Pressable
                  key={color}
                  onPress={() => selectColor(color)}
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: "10%",
                    height: 40,
                    aspectRatio: 1,
                    borderRadius: "50%",
                    backgroundColor: color,
                    borderWidth: selectedColor === color ? 3 : 1,
                    borderColor: selectedColor === color ? "#ff0000" : "#ccc"
                  }}
              >
                {selectedColor === color && <Ionicons name="checkmark-outline" size={24} color="#ffffff"/>}
              </Pressable>
          ))}
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  inputBlock: {
    marginTop: 15,
  },
  inputTitle: {
    marginBottom: 5,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  viewBox: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  colorItem: {}
});