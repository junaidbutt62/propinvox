import { createContext, useContext, useState, type ReactNode } from 'react';

interface ConsultationState {
  isOpen: boolean;
  preselectedPlan: string | null;
  open: (plan?: string) => void;
  close: () => void;
}

const ConsultationContext = createContext<ConsultationState | undefined>(undefined);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedPlan, setPlan] = useState<string | null>(null);

  const open = (plan?: string) => {
    setPlan(plan ?? null);
    setIsOpen(true);
  };
  const close = () => setIsOpen(false);

  return (
    <ConsultationContext.Provider value={{ isOpen, preselectedPlan, open, close }}>
      {children}
    </ConsultationContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useConsultation(): ConsultationState {
  const ctx = useContext(ConsultationContext);
  if (!ctx) throw new Error('useConsultation must be used within ConsultationProvider');
  return ctx;
}
