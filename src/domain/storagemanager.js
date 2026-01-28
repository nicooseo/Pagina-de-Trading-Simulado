export class StorageManager {
  constructor() {
    this._data = new Map();
  }

  set(key, value) {
    this._data.set(key, value);
  }

  get(key, defaultValue = null) {
    return this._data.has(key) ? this._data.get(key) : defaultValue;
  }

  has(key) {
    return this._data.has(key);
  }

  remove(key) {
    this._data.delete(key);
  }

  clear() {
    this._data.clear();
  }

  serialize() {
    const obj = {};
    this._data.forEach((value, key) => {
      obj[key] = value;
    });
    return obj;
  }

  deserialize(data) {
    if (!data || typeof data !== "object") {
      return;
    }
    this._data.clear();
    Object.keys(data).forEach((key) => {
      this._data.set(key, data[key]);
    });
  }
}
