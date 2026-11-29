import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import React, {useEffect, useState} from "react";
import Input from "../Input";
import {SafeAreaView} from "react-native-safe-area-context";
import Button from "@/components/Button";
import ColorPicker from "@/components/ColorPicker";
import InputsRate from "@/components/InputsRate";
import Ionicons from "@react-native-vector-icons/ionicons";
import {addRates, editRate, getRateById} from "@/database/rateService";

type FormField = {
  value: string;
  status: boolean;
};

export type FormState = Record<string, FormField>;

export default function CreateRate({isOpen, close, editId = null}: {
  isOpen: boolean;
  editId?: number | null;
  close: (status: boolean) => void
}) {
  const initialFormValue = {
    name: {value: '', status: false},
    rate: {value: '', status: false},
    color: {value: "", status: false},
  }
  const [error, setError] = useState("");
  const [formValue, setFormValue] = useState<FormState>(initialFormValue);

  const buttonStatus = Object.values(formValue).every(item => item.status);
  const title = editId === null ? "Новый тариф" : "Редактировать тариф";

  const changeValue = (name: string, value: string, status: boolean) => {
    setFormValue(prev => ({...prev, [name]: {value, status}}));
  }

  useEffect(() => {
    if (isOpen && editId !== null) {
      loadData(editId);
    }

    if (isOpen && editId === null) {
      setFormValue(initialFormValue);
    }
  }, [isOpen, editId]);

  const loadData = (id: number) => {
    getRateById(id).then((res) => {
      if (res.status) {
        setFormValue({
          name: {value: res.result?.name || "", status: true},
          rate: {value: res.result?.rate || "", status: true},
          color: {value: res.result?.color || "", status: true}
        })
      }
    })
  }

  const clearClose = (status: boolean) => {
    setFormValue(initialFormValue);
    close(status);
  }

  const save = () => {
    setError("");
    if (editId !== null) {
      editRate({
        id: editId,
        name: formValue['name'].value,
        rate: formValue['rate'].value,
        color: formValue['color'].value
      }).then(res => {
        if (res.status) {
          clearClose(true);
        } else {
          setError(res.error);
        }
      })
    } else {
      addRates({
        id: null,
        name: formValue['name'].value,
        rate: formValue['rate'].value,
        color: formValue['color'].value
      }).then(res => {
        if (res.status) {
          clearClose(true);
        } else {
          setError(res.error);
        }
      })
    }
  }

  return (
      <Modal visible={isOpen} animationType="slide">
        <SafeAreaView style={styles.modalContainer} edges={["top"]}>
          <KeyboardAvoidingView
              style={styles.keyboardContainer}
              behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <View style={styles.container}>
              <TouchableOpacity style={styles.btnClose} onPress={() => clearClose(false)}>
                <Ionicons name="close" size={28} color="#4a5565"/>
              </TouchableOpacity>
              <Text style={styles.title}>{title}</Text>
              <ScrollView
                  style={styles.scroll}
                  contentContainerStyle={styles.scrollContent}
                  keyboardShouldPersistTaps="handled"
                  showsVerticalScrollIndicator={false}
              >
                <Input label="Название"
                       name="name"
                       value={formValue["name"].value}
                       onChange={changeValue}
                       required={true}
                />
                <InputsRate label="Тариф"
                            name="rate"
                            type="decimal"
                            value={formValue["rate"].value}
                            onChange={changeValue}
                />
                <ColorPicker label="Цвет" name="color" value={formValue["color"].value} checkColor={changeValue}/>
              </ScrollView>
              {error && <Text>{error}</Text>}
              <View style={styles.footer}>
                <Button title="Сохранить" onPress={save} style={{marginTop: 20}} styleName="success"
                        disabled={!buttonStatus}/>
              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    position: "relative",
    padding: 20
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 20,
  },
  footer: {
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  btnClose: {
    position: "absolute",
    top: 15,
    right: 15,
    zIndex: 9,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingBottom: 10,
    color: "#1e2939"
  },
});