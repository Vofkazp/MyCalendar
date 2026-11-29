import React, {ReactElement, useEffect, useState} from "react";
import {StyleProp, StyleSheet, Text, TextInput, View, ViewStyle} from "react-native";

export default function Input({
                                label,
                                name,
                                value,
                                onChange,
                                style,
                                type = "text",
                                required = false,
                                pattern,
                                errorText
                              }: {
  label: string,
  name: string,
  value: string,
  onChange: (name: string, value: string, status: boolean) => void,
  style?: StyleProp<ViewStyle>,
  type?: "none" | "text" | "decimal" | "numeric" | "tel" | "search" | "email" | "url",
  required?: boolean,
  pattern?: RegExp,
  errorText?: string
}): ReactElement {
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState(false);
  const [textError, setTextError] = useState(errorText);
  const req = "Это поле обязательное!!!";

  useEffect(() => {
    if (error) setError(false);
  }, [value]);

  const checkForm = () => {
    setFocused(false);
    validate(value);
  }

  const validate = (text: string) => {
    let result = true;

    if (required && text.trim().length === 0) {
      result = false;
      setTextError(req);
    } else if (pattern && !pattern.test(text)) {
      result = false;
      setTextError(errorText);
    }
    setError(!result);

    return result;
  };

  const checkValue = (value: string) => {
    onChange(name, value, validate(value));
  }

  return <View style={[styles.inputBlock, style]}>
    <Text style={styles.inputTitle}>{label}</Text>
    <View style={[styles.viewBox, {
      borderWidth: focused ? 2 : 1,
      borderColor: error ? "#ef4444" : focused ? "#d4e7fd" : "#e5e7eb",
    }]}>
      <TextInput
          value={value}
          style={styles.input}
          inputMode={type}
          onChangeText={checkValue}
          onFocus={() => setFocused(true)}
          onBlur={checkForm}
      />
    </View>
    <Text style={[styles.errorLabel, {opacity: error ? 1 : 0}]}>{textError}</Text>
  </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: "#1e2939",
    height: 45,
  },
  errorLabel: {
    fontSize: 12,
    lineHeight: 16,
    paddingHorizontal: 10,
    color: "#bc0707"
  }
});