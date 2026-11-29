import React, {useEffect, useState} from "react";
import {TextInput, View, StyleSheet} from "react-native";

export default function InputItem({value, checkVal}: { value: string, checkVal: (value: string) => void }) {
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState(false);

  const checkValueOnBlur = () => {
    setError(value.trim().length === 0);
  }

  const handleChange = (val: string) => {
    setError(false);
    checkVal(val);
  };

  return (
      <View style={[styles.viewBox, {
        borderWidth: focused ? 2 : 1,
        borderColor: error ? "#ef4444" : focused ? "#d4e7fd" : "#e5e7eb",
      }]}>
        <TextInput
            value={value}
            style={styles.input}
            onChangeText={handleChange}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false);
              checkValueOnBlur();
            }}
        />
      </View>
  );
}

const styles = StyleSheet.create({
  viewBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 10
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: "#1e2939",
    height: 45,
  },
});