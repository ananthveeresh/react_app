import { useContext, useEffect } from "react";
import { CompanyContext } from "../context/CompanyContext";

export const useCompanies = () => {
  const { setCompanies, setLoading, setError } = useContext(CompanyContext);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        const res = await fetch("/companies.json");
        const data = await res.json();
        setCompanies(data);
      } catch (err) {
        setError("Failed to load company data");
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  return {};
};
