import { createContext, useState } from "react";

export const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [filters, setFilters] = useState({ name: "", location: "", industry: "" });
  const [sortOrder, setSortOrder] = useState("asc");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <CompanyContext.Provider
      value={{
        companies,
        setCompanies,
        filters,
        setFilters,
        sortOrder,
        setSortOrder,
        loading,
        setLoading,
        error,
        setError,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};
