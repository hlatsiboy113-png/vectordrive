import { useEffect } from 'react';
import { useCars } from './hooks/useCars';
import AnimatedBackground from './components/AnimatedBackground/AnimatedBackground';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import SearchBar from './components/SearchBar/SearchBar';
import ApiKeyPanel from './components/ApiKeyPanel/ApiKeyPanel';
import ManufacturerGrid from './components/ManufacturerGrid/ManufacturerGrid';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import EmptyState from './components/EmptyState/EmptyState';
import Footer from './components/Footer/Footer';
import styles from './App.module.css';

export default function App() {
  const {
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
  } = useCars();

  useEffect(() => {
    fetchAllManufacturers();
  }, [fetchAllManufacturers]);

  const handleSearch = (query) => searchManufacturers(query);
  const handleClear = () => clearSearch();
  const handleRetry = () => fetchAllManufacturers();
  const handleKeyChange = (key) => configureProvider(key);
  const handleKeyClear = () => configureProvider('');

  const showEmpty = !loading && !error && hasSearched && filtered.length === 0;
  const showGrid = !loading && !error && filtered.length > 0;
  const showInitialLoading = !loading && !error && !hasSearched && manufacturers.length === 0;

  return (
    <div className={styles.app}>
      <AnimatedBackground />
      <Navbar />
      <main className={styles.main}>
        <Hero />
        <div className="container">
          <SearchBar
            onSearch={handleSearch}
            onClear={handleClear}
            loading={loading}
          />

          <ApiKeyPanel
            apiKey={apiKey}
            provider={provider}
            onKeyChange={handleKeyChange}
            onClear={handleKeyClear}
          />

          {loading && <LoadingSpinner />}

          {!loading && error && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}

          {showEmpty && <EmptyState query="your search" />}

          {showGrid && (
            <ManufacturerGrid
              manufacturers={filtered}
              provider={provider}
            />
          )}

          {showInitialLoading && <LoadingSpinner />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
