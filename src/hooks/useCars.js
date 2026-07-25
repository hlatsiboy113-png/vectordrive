import { useState, useCallback, useRef } from 'react';
import {
  fetchJson,
  getManufacturersUrl,
  getSearchUrl,
  getCarImageUrl,
  getCvSearchUrl,
  getCvAuthHeaders,
  detectProvider,
} from '../services/api';

/**
 * useCars.js — Production-grade vehicle data hook
 * Primary: FIPE (free) with picsum.photos images
 * Premium: CarVector (bearer auth)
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

  const configureProvider = useCallback((key) => {
    setApiKey(key);
    setProvider(detectProvider(key));
  }, []);

  /**
   * Enrich FIPE manufacturers with image URLs.
   */
  const enrichWithImages = useCallback((data) => {
    return (data || []).map((m) => ({
      ...m,
      _imageUrl: getCarImageUrl(`car-${m.codigo}`, 400, 250),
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
