/**
 * Cliente Supabase MOCK para modo desarrollo (sin .env ni Supabase online).
 * Guarda todo en localStorage del navegador. Solo para probar la UI localmente.
 * NO usar en producción.
 */

const STORAGE_PREFIX = "denim_dev_";

function tableKey(table: string) {
  return `${STORAGE_PREFIX}${table}`;
}

function readTable<T>(table: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(tableKey(table));
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeTable<T>(table: string, data: T[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(tableKey(table), JSON.stringify(data));
  } catch {
    // ignore quota errors in dev
  }
}

function genId() {
  return `dev_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

type FilterFn<T> = (row: T) => boolean;

interface MockQueryBuilder<T> {
  data: T[];
  select(): MockQueryBuilder<T>;
  eq(column: string, value: unknown): MockQueryBuilder<T>;
  order(column: string, { ascending }: { ascending: boolean }): MockQueryBuilder<T>;
  single(): Promise<{ data: T | null; error: any }>;
  insert(row: T): MockQueryBuilder<T>;
  update(row: Partial<T>): MockQueryBuilder<T>;
  delete(): MockQueryBuilder<T>;
  then: Promise<{ data: T[] | T | null; error: any }>["then"];
}

function createMockQuery<T>(initial: T[]): MockQueryBuilder<T> {
  let filtered = [...initial];
  let ordered = [...filtered];
  let done = false;

  const builder: any = {
    select() {
      filtered = [...initial];
      ordered = [...filtered];
      return builder;
    },
    eq(column: string, value: unknown) {
      filtered = filtered.filter((row: any) => row[column] === value);
      ordered = [...filtered];
      return builder;
    },
    order(column: string, { ascending = true }: { ascending?: boolean }) {
      ordered = [...filtered].sort((a: any, b: any) => {
        const av = a[column];
        const bv = b[column];
        if (av < bv) return ascending ? -1 : 1;
        if (av > bv) return ascending ? 1 : -1;
        return 0;
      });
      return builder;
    },
    async single() {
      const row = ordered[0] ?? null;
      return { data: row, error: null };
    },
    insert(row: T) {
      const newRow = { ...row, id: (row as any).id || genId() } as T;
      const current = readTable<T>(tableName);
      writeTable(tableName, [...current, newRow]);
      return builder;
    },
    update(row: Partial<T>) {
      const current = readTable<T>(tableName);
      const next = current.map((r: any) => {
        const match = ordered.some((o: any) => o.id === r.id);
        return match ? { ...r, ...row } : r;
      });
      writeTable(tableName, next);
      return builder;
    },
    delete() {
      const idsToDelete = new Set(ordered.map((o: any) => o.id));
      const current = readTable<T>(tableName);
      writeTable(tableName, current.filter((r: any) => !idsToDelete.has((r as any).id)));
      return builder;
    },
    then(resolve: any) {
      resolve({ data: ordered, error: null });
      return { catch: () => {} } as any;
    },
  };

  // Closure sobre el nombre de tabla para insert/update/delete
  let tableName = "";
  Object.defineProperty(builder, "tableName", {
    get() { return tableName; },
    set(v: string) { tableName = v; },
  });

  return builder;
}

export function createDevClient() {
  return {
    from: <T>(table: string) => {
      const q = createMockQuery<T>(readTable<T>(table));
      (q as any).tableName = table;
      return q;
    },
    auth: {
      getUser: async () => ({ data: { user: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    },
  } as any;
}
