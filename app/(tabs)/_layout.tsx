import {Tabs} from 'expo-router';
import {CalendarDays, Settings} from "lucide-react-native";

export default function TabLayout() {

  return (
      <Tabs>
        <Tabs.Screen
            name="index"
            options={{
              title: 'Календарь',
              tabBarLabel: "Календарь",
              tabBarIcon: ({color, size}) => (
                  <CalendarDays color={color} size={size} />
              )
            }}
        />
        <Tabs.Screen
            name="options"
            options={{
              title: 'Настройки',
              tabBarLabel: "Настройки",
              tabBarIcon: ({color, size}) => (
                  <Settings color={color} size={size} />
              ),
            }}
        />
      </Tabs>
  );
}
