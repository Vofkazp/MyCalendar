import {Modal, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React, {useEffect, useState} from "react";
import {getRateList, Rates} from "@/database/rateService";

export default function SelectDay({isOpen, closeModal}: {
  isOpen: boolean,
  closeModal: (rate: Rates | null) => void,
}) {
  const [rateList, setRateList] = useState<Rates[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    getRateList().then((data) => {
      if (data.status) setRateList(data.result);
    })
  }

  return (
      <Modal
          animationType="fade"
          transparent={true}
          visible={isOpen}
          onRequestClose={() => closeModal(null)}
          style={styles.centeredView}
      >
        <TouchableOpacity style={styles.backgroundBlock}
                          onPress={() => closeModal(null)}></TouchableOpacity>
        <View style={styles.modalView}>
          <Text style={styles.title}>Выберите позицию</Text>
          {rateList.map((item) => (
              <TouchableOpacity key={item.id} style={styles.row} onPress={() => closeModal(item)}>
                <Text style={[styles.positionName, {backgroundColor: item.color}]}>{item.name}</Text>
              </TouchableOpacity>
          ))}
        </View>
      </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    position: "relative"
  },
  backgroundBlock: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.85)",
  },
  modalView: {
    position: "absolute",
    top: "40%",
    left: "10%",
    width: "80%",
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
    marginTop: 15
  },
  positionName: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: 500,
    color: "#fff",
    paddingHorizontal: 10,
    borderRadius: 4
  }
});