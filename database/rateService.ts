import {dbPromise} from "./database";

export interface Rates {
  id: number | null;
  name: string;
  rate: string;
  color: string;
}

type ServiceSuccess<T> = {
  status: true;
  result: T;
};

type ServiceError = {
  status: false;
  error: string;
};

export type ServiceResult<T> = ServiceSuccess<T> | ServiceError;

export async function addRates(data: Rates): Promise<ServiceResult<number>> {
  const db = await dbPromise;
  try {
    const result = await db.runAsync(
        "INSERT INTO rates (name, rate, color) VALUES (?, ?, ?)",
        [data.name, data.rate, data.color]
    );
    return {status: true, result: result.lastInsertRowId};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function getRateList(): Promise<ServiceResult<Rates[]>> {
  const db = await dbPromise;
  try {
    const records = await db.getAllAsync<Rates>(`SELECT * FROM rates ORDER BY rate ASC`);
    return {status: true, result: records};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function getRateById(id: number): Promise<ServiceResult<Rates | null>> {
  const db = await dbPromise;
  try {
    const record = await db.getFirstAsync<Rates>("SELECT * FROM rates WHERE id = ?", [id]);
    return {status: true, result: record};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function editRate(data: Rates): Promise<ServiceResult<number>> {
  const db = await dbPromise;
  try {
    const result = await db.runAsync(
        "UPDATE rates SET name=?, rate=?, color=? WHERE id=?",
        [data.name, data.rate, data.color, data.id]
    );
    return {status: true, result: result.changes};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}

export async function deleteRate(id: number): Promise<ServiceResult<number>> {
  const db = await dbPromise;
  try {
    const result = await db.runAsync(
        "DELETE FROM rates WHERE id=?", [id]
    );
    return {status: true, result: result.changes};
  } catch (error) {
    return {
      status: false,
      error: error instanceof Error ? error.message : "Неизвестная ошибка!!!"
    };
  }
}