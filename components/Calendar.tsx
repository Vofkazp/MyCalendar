import React, {useEffect, useState} from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";
import dayjs, {Dayjs} from "dayjs";
import ButtonIcon from "@/components/ButtonIcon";
import {Records} from "@/database/recordService";

type Day = {
  date: Dayjs;
  day: string;
  thisMonth: boolean;
  today: boolean;
  record: {
    name: string;
    color: string;
  } | null;
}

export default function Calendar({recordList, currentData, selectedDay}: {
  recordList: Records[],
  currentData: (day: Dayjs) => void,
  selectedDay: (day: Dayjs) => void
}) {
  const [currentMonth, setCurrentMonth] = useState<Dayjs>(dayjs().startOf("month"));
  const [monthArray, setMonthArray] = useState<Day[][]>([]);

  useEffect(() => {
    createCalendar();
    currentData(currentMonth);
  }, [currentMonth, recordList]);

  const createCalendar = () => {
    let startDay = currentMonth.startOf("week");
    const endDay = currentMonth.endOf("month").endOf("week");
    const month: Day[][] = [];

    while (!startDay.isAfter(endDay, "day")) {
      const week: Day[] = [];
      for (let i = 0; i < 7; i++) {
        const record = recordList.find(el => el.date === startDay.toISOString());
        week.push({
          date: startDay,
          day: startDay.format("D"),
          thisMonth: startDay.isSame(currentMonth, "month"),
          today: startDay.isSame(dayjs(), "day"),
          record: record ? {name: record.rateName, color: record.rateColor} : null
        });
        startDay = startDay.add(1, "day");
      }
      month.push(week);
    }
    setMonthArray(month);
  }

  const nextMonth = () => {
    setCurrentMonth(prevMonth => prevMonth.add(1, "month"));
  }

  const prevMonth = () => {
    setCurrentMonth(prevMonth => prevMonth.subtract(1, "month"));
  }

  const ucFirst = (str: string) => {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const select = (toMonth: boolean, day: Dayjs) => {
    if (toMonth) selectedDay(day);
  }

  return (
      <View style={styles.container}>
        <View style={styles.row}>
          <ButtonIcon name="chevron-back-outline" onPress={prevMonth}/>
          <Text style={styles.monthName}>{ucFirst(currentMonth.format("MMMM YYYY"))}</Text>
          <ButtonIcon name="chevron-forward-outline" onPress={nextMonth}/>
        </View>
        <View style={[styles.week, {borderBottomWidth: .5, borderColor: "#7a7a7a"}]}>
          <View style={styles.dayName}><Text style={styles.titleName}>ПН.</Text></View>
          <View style={styles.dayName}><Text style={styles.titleName}>ВТ.</Text></View>
          <View style={styles.dayName}><Text style={styles.titleName}>СР.</Text></View>
          <View style={styles.dayName}><Text style={styles.titleName}>ЧТ.</Text></View>
          <View style={styles.dayName}><Text style={styles.titleName}>ПТ.</Text></View>
          <View style={styles.dayName}><Text style={styles.titleName}>СБ.</Text></View>
          <View style={styles.dayName}><Text style={styles.titleName}>ВС.</Text></View>
        </View>
        {monthArray.map((week, index) => (
            <View key={index} style={styles.week}>
              {week.map((day, i) => (
                  <TouchableOpacity
                      onPress={() => select(day.thisMonth, day.date)}
                      key={i}
                      style={[
                        styles.day,
                        {borderColor: day.today ? "#bc0101" : "transparent"}
                      ]}
                  >
                    <Text
                        style={[
                          styles.dayNumber,
                          {color: !day.thisMonth ? "#a6a6a6" : day.today ? "#bc0101" : "#000"}
                        ]}
                    >
                      {day.day}
                    </Text>
                    {day.record &&
                        <Text
                            numberOfLines={1}
                            ellipsizeMode="tail"
                            style={[styles.dayRecord, {backgroundColor: day.record.color}]}
                        >
                          {day.record.name}
                        </Text>
                    }
                  </TouchableOpacity>
              ))}
            </View>
        ))}
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#7a7a7a",
    borderRadius: 8,
    padding: 5
  },
  week: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    marginHorizontal: 15,
  },
  monthName: {
    fontSize: 20,
    fontWeight: 500
  },
  dayName: {
    flex: 1,
    paddingVertical: 10,
  },
  day: {
    flex: 1,
    aspectRatio: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 2
  },
  titleName: {
    fontSize: 14,
    textAlign: "center",
    fontWeight: 600,
    color: "#7a7a7a"
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: 500,
    textAlign: "center",
    paddingTop: 5
  },
  dayRecord: {
    fontSize: 12,
    textAlign: "center",
    color: "#fff",
    paddingHorizontal: 5,
    lineHeight: 18,
    borderRadius: 4
  }
})