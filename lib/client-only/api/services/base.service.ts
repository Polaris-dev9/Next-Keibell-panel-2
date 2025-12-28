export interface BaseService<T> {
  getAll(query?: Record<string, string>): Promise<T[]>;
  getById(id: string): Promise<T>;
}
