import {dbPromise} from "./database";
import {ServiceResult} from "@/database/rateService";

export interface Records {
  id: number | null;
  rateId: number;
  rateName: string;
  rateColor: string;
  ratePrice: string;
  date: string;
}

export async function addRecord(data: Records): Promise<ServiceResult<number>> {
  const db = await dbPromise;
  try {
    const result = await db.runAsync(
        "INSERT INTO records (rateId, rateName, rateColor, ratePrice, date) VALUES (?, ?, ?, ?, ?)",
        [data.rateId, data.rateName, data.rateColor, data.ratePrice, data.date]
    );
    return {status: true, result: result.lastInsertRowId};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function getRecordList(dateStart: string, dateEnd: string): Promise<ServiceResult<Records[]>> {
  const db = await dbPromise;
  try {
    const records = await db.getAllAsync<Records>(
        "SELECT * FROM records WHERE date >= ? AND date <= ? ORDER BY date ASC",
        [dateStart, dateEnd]
    );
    return {status: true, result: records};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function getRecordByDate(date: string): Promise<ServiceResult<Records | null>> {
  const db = await dbPromise;
  try {
    const record = await db.getFirstAsync<Records>("SELECT * FROM records WHERE date = ?", [date]);
    return {status: true, result: record};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function editRecord(data: Records): Promise<ServiceResult<number>> {
  const db = await dbPromise;
  try {
    const result = await db.runAsync(
        "UPDATE records SET rateId=?, rateName=?, rateColor=?, ratePrice=?, date=? WHERE id=?",
        [data.rateId, data.rateName, data.rateColor, data.ratePrice, data.date, data.id]
    );
    return {status: true, result: result.changes};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function deleteRecord(id: number): Promise<ServiceResult<number>> {
  const db = await dbPromise;
  try {
    const result = await db.runAsync(
        "DELETE FROM records WHERE id=?", [id]
    );
    return {status: true, result: result.changes};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}