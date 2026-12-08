import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../api/client';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [settings, setSettings] = useState({
    storeName: 'Aurelia & Co.',
    tagline: 'Fine Gold, Diamond & Heritage Atelier',
    currencySymbol: '₹',
    currencyCode: 'INR',
    announcementEnabled: true,
    announcementText: '',
    accentColor: '#C8A253',
  });
  const [sections, setSections] = useState([]);
  const [rates, setRates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const refreshSite = useCallback(async () => {
    setLoading(true);
    setApiError('');
    try {
      const res = await api.get('/site');
      if (res.data.settings) setSettings(res.data.settings);
      setSections(res.data.sections || []);
      setRates(res.data.rates || []);
      setCategories(res.data.categories || []);
    } catch (err) {
      console.error('Failed to load site configuration:', err);
      setApiError(
        err.response?.data?.message ||
          'Unable to reach the backend API. Make sure the Express server and MongoDB are running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSite();
  }, [refreshSite]);

  const ratesMap = rates.reduce((acc, item) => {
    acc[item.metalKey] = item.ratePerGram;
    return acc;
  }, {});

  return (
    <StoreContext.Provider
      value={{
        settings,
        sections,
        rates,
        ratesMap,
        categories,
        loading,
        apiError,
        refreshSite,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
