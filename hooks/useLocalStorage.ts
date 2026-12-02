import { useCallback, useSyncExternalStore } from "react";

// Nome de um evento nosso, para avisar os componentes quando o localStorage muda
const EVENTO = "local-storage-atualizado";

function subscrever(aoMudar: () => void) {
  window.addEventListener("storage", aoMudar); // mudanças vindas de outros separadores
  window.addEventListener(EVENTO, aoMudar); // mudanças feitas neste separador
  return () => {
    window.removeEventListener("storage", aoMudar);
    window.removeEventListener(EVENTO, aoMudar);
  };
}

// Funciona como o useState, mas o valor fica guardado no localStorage.
// Nota: o valorInicial deve ser uma constante (fora do componente).
export function useLocalStorage<T>(chave: string, valorInicial: T) {
  // useSyncExternalStore lê dados que vivem fora do React (como o localStorage).
  // No servidor não existe localStorage, por isso devolve null (3.º argumento).
  const texto = useSyncExternalStore(
    subscrever,
    () => localStorage.getItem(chave),
    () => null
  );

  const valor: T = texto === null ? valorInicial : (JSON.parse(texto) as T);

  const guardar = useCallback(
    (novo: T | ((anterior: T) => T)) => {
      const atualTexto = localStorage.getItem(chave);
      const atual: T =
        atualTexto === null ? valorInicial : (JSON.parse(atualTexto) as T);
      const proximo =
        typeof novo === "function" ? (novo as (anterior: T) => T)(atual) : novo;

      localStorage.setItem(chave, JSON.stringify(proximo));
      window.dispatchEvent(new Event(EVENTO));
    },
    [chave, valorInicial]
  );

  return [valor, guardar] as const;
}
