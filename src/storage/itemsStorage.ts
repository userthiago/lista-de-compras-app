import { FilterStatus } from "@/types/FilterStatus";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ITEM_STORAGE_KEY = "@comprar:items";

export type ItemStorage = {
  id: string;
  description: string;
  status: FilterStatus;
};

async function get(): Promise<ItemStorage[]> {
  try {
    const storage = await AsyncStorage.getItem(ITEM_STORAGE_KEY);
    const items: ItemStorage[] = storage ? JSON.parse(storage) : [];
    return items;
  } catch (error) {
    throw new Error("GET_ITEMS: " + error);
  }
}

async function getByStatus(status: FilterStatus): Promise<ItemStorage[]> {
  const items = await get();
  return items.filter((item) => item.status === status);
}

async function save(items: ItemStorage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ITEM_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    throw new Error("SAVE_ITEMS: " + error);
  }
}

async function add(item: ItemStorage): Promise<ItemStorage[]> {
  const items = await get();
  const updatedItems = [...items, item];

  await save(updatedItems);

  return updatedItems;
}

async function remove(id: string): Promise<void> {
  const items = await get();
  const filteredItems = items.filter((item) => item.id !== id);
  await save(filteredItems);
}

async function clear(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ITEM_STORAGE_KEY);
  } catch (error) {
    throw new Error("CLEAR_ITEMS: " + error);
  }
}

async function toggleStatus(id: string): Promise<void> {
  const items = await get();
  const updatedItems = items.map((item) => {
    if (item.id === id) {
      const newStatus =
        item.status === FilterStatus.PENDING
          ? FilterStatus.DONE
          : FilterStatus.PENDING;
      return { ...item, status: newStatus };
    }
    return item;
  });

  await save(updatedItems);
}

export const itemsStorage = {
  get,
  getByStatus,
  save,
  add,
  remove,
  clear,
  toggleStatus,
};
