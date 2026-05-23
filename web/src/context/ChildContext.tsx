import { createContext, useContext, useState, type ReactNode } from 'react';

interface ChildContextValue {
  selectedChildId: string | null;
  setSelectedChildId: (id: string | null) => void;
}

const ChildContext = createContext<ChildContextValue | null>(null);

export function ChildProvider({ children }: { children: ReactNode }) {
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);

  return (
    <ChildContext.Provider value={{ selectedChildId, setSelectedChildId }}>
      {children}
    </ChildContext.Provider>
  );
}

export function useChildContext() {
  const ctx = useContext(ChildContext);
  if (!ctx) throw new Error('useChildContext must be used within ChildProvider');
  return ctx;
}
