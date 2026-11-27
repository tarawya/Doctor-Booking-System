import { useState, useEffect, useCallback } from 'react';
import { fetchDoctors } from '../services/apiService';

/**
 * Custom React Hook: useDoctors
 * Manages doctor directory fetching, search/department filtering,
 * loading state, and error recovery.
 */
export function useDoctors(initialDepartment = 'All Departments', initialSearch = '') {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [department, setDepartment] = useState(initialDepartment);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDoctors = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchDoctors({
        search: searchTerm,
        department,
      });
      setDoctors(results);
    } catch (err) {
      setError(err.message || 'Unable to load physicians.');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, department]);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  return {
    doctors,
    searchTerm,
    setSearchTerm,
    department,
    setDepartment,
    loading,
    error,
    reload: loadDoctors,
  };
}
