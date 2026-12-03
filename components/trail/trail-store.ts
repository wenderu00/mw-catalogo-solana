/**
 * Progresso da trilha salvo no localStorage (chave `sol-trilha-v1`).
 * Lido via useSyncExternalStore: no servidor e na hidratação o snapshot é vazio,
 * então o HTML estático nunca diverge do primeiro render do cliente.
 */
const KEY = "sol-trilha-v1";
const listeners = new Set<() => void>();
/** Cópia em memória para quando o localStorage não está disponível. */
let memory: string | null = null;

function read(): string {
  if (memory !== null) return memory;
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function subscribeTrail(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const getTrailSnapshot = () => read();
export const getTrailServerSnapshot = () => "";

/** Converte o valor bruto salvo em uma lista de slugs concluídos. */
export function parseTrail(raw: string): string[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    const list = Array.isArray(data) ? data : (data as { done?: unknown } | null)?.done;
    return Array.isArray(list) ? list.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function writeTrail(done: Iterable<string>) {
  const list = [...new Set(done)];
  const raw = list.length ? JSON.stringify({ done: list }) : "";
  try {
    if (raw) window.localStorage.setItem(KEY, raw);
    else window.localStorage.removeItem(KEY);
    memory = null;
  } catch {
    // armazenamento indisponível (modo privado etc.): mantém só nesta aba
    memory = raw;
  }
  for (const listener of listeners) listener();
}
