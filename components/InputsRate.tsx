import React, {ReactElement, useEffect, useState} from "react";
import {StyleProp, StyleSheet, Text, TextInput, View, ViewStyle} from "react-native";
import ButtonIcon from "@/components/ButtonIcon";
import InputItem from "@/components/InputItem";

export default function InputsRate({
                                     label,
                                     name,
                                     value,
                                     onChange,
                                     style,
                                     type = "text",
                                   }: {
  label: string,
  name: string,
  value: string,
  onChange: (name: string, value: string, status: boolean) => void,
  style?: StyleProp<ViewStyle>,
  type?: "none" | "text" | "decimal" | "numeric" | "tel" | "search" | "email" | "url",
}): ReactElement {
  const [values, setValues] = useState<string[]>([""]);
  const [error, setError] = useState(false);
  const textError = "Это поле обязательное!!!";

  useEffect(() => {
    if (error) setError(false);
    setValues(value.split("/"));
  }, [value]);


  const validate = (array: string[]) => {
    const valid = array.every(item => item.trim() !== "");
    setError(!valid);
    return valid;
  };

  const checkValue = (index: number, value: string) => {
    const newArray = [...values];
    newArray[index] = value;
    setValues(newArray);
    const valid = validate(newArray);
    onChange(name, newArray.join("/"), valid);
  }

  const addRow = () => {
    const newArray = [...values, ""];
    setValues(newArray);
    onChange(name, newArray.join("/"), validate(newArray));
  }

  const removeRow = (id: number) => {
    const newArray = values.filter((_, index) => index !== id);
    setValues(newArray);
    onChange(name, newArray.join("/"), validate(newArray));
  }

  return <View style={[styles.inputBlock, style]}>
    <Text style={styles.inputTitle}>{label}</Text>
    <View>
      {values.map((item, i) =>
          <View key={i} style={styles.row}>
            <InputItem value={item} checkVal={(v) => checkValue(i, v)}/>
            <ButtonIcon style={{marginBottom: 10}} name="close" color="#ff0000" onPress={() => removeRow(i)}/>
          </View>
      )}
    </View>
    <Text style={[styles.errorLabel, {opacity: error ? 1 : 0}]}>{textError}</Text>
    <ButtonIcon name="add-outline" onPress={addRow}/>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 15
  },
  errorLabel: {
    fontSize: 12,
    lineHeight: 16,
    paddingHorizontal: 10,
    color: "#bc0707"
  }
});