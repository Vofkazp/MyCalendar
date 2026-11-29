import {Stack} from 'expo-router';
import "@/utils/dayjs";
import {useEffect, useState} from "react";
import {initDatabase} from "@/database/migrations";

export default function RootLayout() {
  const [databaseReady, setDatabaseReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    const initialize = async () => {
      try {
        await initDatabase();
        if (mounted) {
          setDatabaseReady(true);
        }
      } catch (error) {
        console.error(
            "Ошибка инициализации базы данных:",
            error
        );
      }
    };
    initialize();
    return () => {
      mounted = false;
    };
  }, []);

  return (
      <Stack>
        <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
      </Stack>
  );
}
