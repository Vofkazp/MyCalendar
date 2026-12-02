import {StyleSheet, View, Text} from 'react-native';
import Calendar from "@/components/Calendar";
import {Dayjs} from "dayjs";
import {useEffect, useState} from "react";
import SelectDay from "@/components/modals/SelectDay";
import {addRecord, editRecord, getRecordByDate, getRecordList, Records} from "@/database/recordService";
import {Rates} from "@/database/rateService";

export default function TabCalendar() {
  const [month, setMonth] = useState<Dayjs>();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Dayjs | null>(null);
  const [records, setRecords] = useState<Records[]>([]);
  const [rateList, setRateList] = useState<{ rate: number, sum: number, days: number, color: string }[]>([]);

  useEffect(() => {
    if (month) loadData();
  }, [month]);

  const loadData = () => {
    if (!month) return;
    const endDate = month.endOf("month").toISOString();
    getRecordList(month.toISOString(), endDate).then((data) => {
      if (data.status) {
        setRecords(data.result);
        calculate(data.result);
      }
    })
  }

  const selected = (day: Dayjs) => {
    setData(day);
    setOpen(true);
  }

  const selectedRate = async (rate: Rates | null) => {
    setOpen(false);
    if (rate !== null && data !== null) {
      const recordItem = await getRecordByDate(data.toISOString());
      if (recordItem.status && recordItem.result) {
        editRecord({
          id: recordItem.result.id,
          rateId: rate.id!,
          rateName: rate.name,
          rateColor: rate.color,
          ratePrice: rate.rate,
          date: data.toISOString(),
        }).then(res => {
          if (res.status) {
            loadData();
          }
        })
      } else {
        addRecord({
          id: null,
          rateId: rate.id!,
          rateName: rate.name,
          rateColor: rate.color,
          ratePrice: rate.rate,
          date: data.toISOString(),
        }).then(res => {
          if (res.status) {
            loadData();
          }
        })
      }
    }
    setData(null);
  }

  const calculate = (recordsArray: Records[]) => {
    if (recordsArray.length === 0) {
      setRateList([]);
      return;
    }
    const result = recordsArray.reduce<Record<string, { count: number, color: string }>>((state, item) => {
      const prices = item.ratePrice.includes("/")
          ? item.ratePrice.split("/")
          : [item.ratePrice];
      prices.forEach((price) => {
        state[price] = {count: (state[price]?.count ?? 0) + 1, color: item.rateColor};
      });
      return state;
    }, {});
    const countDays = month?.daysInMonth();
    if (!countDays) return;
    const rateArray: { rate: number, sum: number, days: number, color: string }[] = [];
    for (let item in result) {
      rateArray.push(calculateRate(countDays, result[item].count, Number(item), result[item].color));
    }
    setRateList(rateArray);
  }

  const calculateRate = (daysInMonth: number, days: number, rate: number, color: string) => {
    const sum = Number((rate * days / daysInMonth * 0.985).toFixed(2));
    return {rate, sum, days, color};
  }

  console.log(typeof rateList[0].rate)

  return (
      <View style={styles.container}>
        <Calendar recordList={records} currentData={setMonth} selectedDay={selected}/>
        <View style={styles.rateBlock}>
          {rateList.map((item, i) =>
              <View key={i} style={[styles.row, {backgroundColor: item.color}]}>
                {item.rate === 0 ?
                    <Text style={styles.nameRate}>Отпуск - {item.days} дней</Text> :
                    <>
                      <Text style={styles.nameRate}>{item.rate.toLocaleString('ru-RU')}-ка ({item.days} дней) - </Text>
                      <Text style={styles.priceRate}>{item.sum.toLocaleString('ru-RU')}</Text>
                    </>}
              </View>
          )}
        </View>
        {open && <SelectDay isOpen={open} closeModal={selectedRate}/>}
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  rateBlock: {
    marginTop: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6
  },
  nameRate: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: 500,
    color: "#fff"
  },
  priceRate: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: 400,
    fontStyle: 'italic',
    color: "#fff"
  }
});
