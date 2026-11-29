import {StyleSheet, View, Text} from 'react-native';
import {useEffect, useLayoutEffect, useState} from "react";
import ButtonIcon from "@/components/ButtonIcon";
import CreateRate from "@/components/modals/create-rate";
import {deleteRate, getRateList, Rates} from "@/database/rateService";
import {useNavigation} from "expo-router";
import Button from "@/components/Button";

export default function TabOptions() {
  const navigation = useNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [rateList, setRateList] = useState<Rates[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRightContainerStyle: {
        paddingRight: 15,
      },
      headerRight: () => (
          <Button
              title="Новая"
              onPress={() => setIsOpen(true)}
              styleName="primary"
          />
      ),
    });
  }, [navigation]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    getRateList().then(res => {
      if (res.status) setRateList(res.result);
    })
  }

  const close = (status: boolean) => {
    setIsOpen(false);
    setEditId(null);
    loadData();
  }

  const deleteRateById = (id: number) => {
    deleteRate(id).then((res) => {
      if (res.status) loadData();
    })
  }

  const editRate = (id: number) => {
    setEditId(id);
    setIsOpen(true);
  }

  return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Позиции</Text>
          {rateList.length > 0 ? rateList.map(item =>
                  <View key={item.id} style={styles.row}>
                    <Text style={[styles.positionName, {backgroundColor: item.color}]}>{item.name}</Text>
                    <Text style={styles.price}>{item.rate}</Text>
                    <ButtonIcon name="pencil" color="#777" onPress={() => editRate(item.id!)}/>
                    <ButtonIcon name="close" color="#ff0000" onPress={() => deleteRateById(item.id!)}/>
                  </View>
              ) :
              <Text style={styles.noRecord}>Нет записей</Text>
          }
        </View>
        <CreateRate isOpen={isOpen} editId={editId} close={close}/>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15
  },
  card: {
    borderRadius: 8,
    backgroundColor: '#fff',
    padding: 15
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginTop: 15
  },
  title: {
    fontSize: 18,
    fontWeight: 500
  },
  noRecord: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 15
  },
  positionName: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: 500,
    color: "#fff",
    paddingHorizontal: 10,
    borderRadius: 4
  },
  price: {
    flex: 1
  }
});
