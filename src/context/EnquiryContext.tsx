
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type EnquiryStatus = "Pending" | "Accepted" | "Rejected";

export interface Enquiry {
  id: string;
  productId: number;
  productName: string;
  farmerName: string;
  farmerLocation: string;
  price: number;
  quantity: string;
  buyerName: string;
  buyerEmail: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

interface EnquiryContextType {
  enquiries: Enquiry[];
  addEnquiry: (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ) => void;
  updateEnquiryStatus: (
    id: string,
    status: EnquiryStatus
  ) => void;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(
  undefined
);

const STORAGE_KEY = "krushibazar-enquiries";

export function EnquiryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as Enquiry[] : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
  }, [enquiries]);

  const addEnquiry = (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ) => {
    const newEnquiry: Enquiry = {
      ...enquiry,
      id: crypto.randomUUID(),
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    setEnquiries((previous) => [newEnquiry, ...previous]);
  };

  const updateEnquiryStatus = (
    id: string,
    status: EnquiryStatus
  ) => {
    setEnquiries((previous) =>
      previous.map((enquiry) =>
        enquiry.id === id ? { ...enquiry, status } : enquiry
      )
    );
  };

  return (
    <EnquiryContext.Provider
      value={{ enquiries, addEnquiry, updateEnquiryStatus }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiries() {
  const context = useContext(EnquiryContext);

  if (!context) {
    throw new Error(
      "useEnquiries must be used inside EnquiryProvider"
    );
  }

  return context;
}
