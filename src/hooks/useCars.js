import { useState, useCallback, useRef, useEffect } from 'react';
import {
  fetchJson,
  getManufacturersUrl,
  getSearchUrl,
  getBrandLogoUrl,
  getCvSearchUrl,
  getCvAuthHeaders,
  detectProvider,
} from '../services/api';

const STORAGE_KEY = 'vectordrive_cv_key';

/**
 * useCars.js — Production-grade vehicle data hook
 * Primary: FIPE (free) with brand logos via Clearbit
 * Premium: CarVector (bearer auth) — real vehicle images & specs
 */
export function useCars() {
  const [manufacturers, setManufacturers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [provider, setProvider] = useState('fipe');
  const [apiKey, setApiKey] = useState('');
  const abortControllerRef = useRef(null);
  const hydratedRef = useRef(false);

  // Hydrate API key from localStorage once on mount
  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && stored.startsWith('cv_')) {
        setApiKey(stored);
        setProvider('carvector');
      }
    } catch {
      // localStorage may be unavailable (private mode, etc.)
    }
  }, []);

  const configureProvider = useCallback((key) => {
    const trimmed = (key || '').trim();
    setApiKey(trimmed);
    setProvider(detectProvider(trimmed));

    try {
      if (trimmed && trimmed.startsWith('cv_')) {
        localStorage.setItem(STORAGE_KEY, trimmed);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  /**
   * Enrich FIPE manufacturers with brand logo URLs.
   */
  const enrichWithImages = useCallback((data) => {
    return (data || []).map((m) => ({
      ...m,
      _imageUrl: getBrandLogoUrl(m.nome, m.codigo),
      _type: 'manufacturer',
    }));
  }, []);

  /**
   * Fetch all manufacturers / vehicles.
   */
  const fetchAllManufacturers = useCallback(async () => {
    setLoading(true);
    setError(null);
    setHasSearched(false);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      if (provider === 'carvector' && apiKey) {
        const headers = getCvAuthHeaders(apiKey);
        const data = await fetchJson(getCvSearchUrl(''), { headers });
        const vehicles = data.vehicles || data || [];
        setManufacturers(vehicles);
        setFiltered(vehicles);
      } else {
        const data = await fetchJson(getManufacturersUrl());
        const enriched = enrichWithImages(data);
        setManufacturers(enriched);
        setFiltered(enriched);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load manufacturers.');
        setManufacturers([]);
        setFiltered([]);
      }
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  }, [provider, apiKey, enrichWithImages]);

  /**
   * Search manufacturers.
   */
  const searchManufacturers = useCallback(async (query) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setFiltered(manufacturers);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      if (provider === 'carvector' && apiKey) {
        const headers = getCvAuthHeaders(apiKey);
        const data = await fetchJson(getCvSearchUrl(trimmedQuery), { headers });
        const vehicles = data.vehicles || data || [];
        setFiltered(vehicles);
      } else {
        const data = await fetchJson(getSearchUrl());
        const lowerQuery = trimmedQuery.toLowerCase();
        const results = (data || []).filter((m) =>
          m.nome?.toLowerCase().includes(lowerQuery)
        );
        const enriched = enrichWithImages(results);
        setFiltered(enriched);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Search failed. Please try again.');
        setFiltered([]);
      }
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  }, [provider, apiKey, manufacturers, enrichWithImages]);

  const clearSearch = useCallback(() => {
    setFiltered(manufacturers);
    setError(null);
    setHasSearched(false);
  }, [manufacturers]);

  return {
    manufacturers,
    filtered,
    loading,
    error,
    hasSearched,
    provider,
    apiKey,
    configureProvider,
    fetchAllManufacturers,
    searchManufacturers,
    clearSearch,
  };
}
