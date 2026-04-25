import { useParams, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';

// Simple debounce implementation
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Enhanced route hook that manages URL parameters for table state
 * Synchronizes search, filters, and pagination with the URL
 */
export const useRouteHook = (prefix = 'table', defaults = {}) => {
    const params = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    // Initialize state from URL params or defaults
    const initializeState = useCallback(() => {
        const state = { ...defaults };

        // Extract prefixed parameters from URL
        for (const [key, value] of searchParams.entries()) {
            if (key.startsWith(`${prefix}_`)) {
                const stateKey = key.replace(`${prefix}_`, '');

                // Try to parse numbers and booleans
                let parsedValue = value;
                if (value === 'true') parsedValue = true;
                else if (value === 'false') parsedValue = false;
                else if (!isNaN(value) && !isNaN(parseFloat(value))) parsedValue = parseFloat(value);

                state[stateKey] = parsedValue;
            }
        }

        return state;
    }, [searchParams, prefix, defaults]);

    const [urlState, setUrlState] = useState(initializeState);

    // Update URL parameters with debouncing
    const updateUrlParams = useCallback(
        debounce((newState) => {
            const newSearchParams = new URLSearchParams(searchParams);

            // Update prefixed parameters
            Object.entries(newState).forEach(([key, value]) => {
                const paramKey = `${prefix}_${key}`;

                if (value === undefined || value === null || value === '' ||
                    (defaults[key] !== undefined && value === defaults[key])) {
                    // Remove parameter if it's empty or equals default
                    newSearchParams.delete(paramKey);
                } else {
                    newSearchParams.set(paramKey, String(value));
                }
            });

            // Update URL without page reload
            const newSearch = newSearchParams.toString();
            const newUrl = newSearch ? `${location.pathname}?${newSearch}` : location.pathname;

            navigate(newUrl, { replace: true });
        }, 100),
        [searchParams, prefix, defaults, location.pathname, navigate]
    );

    // Update state and URL
    const updateState = useCallback((updates) => {
        const newState = { ...urlState, ...updates };
        setUrlState(newState);
        updateUrlParams(newState);
    }, [urlState, updateUrlParams]);

    // Reset to defaults
    const resetState = useCallback(() => {
        setUrlState(defaults);
        updateUrlParams(defaults);
    }, [defaults, updateUrlParams]);

    // Get API parameters (all search params, not just prefixed ones)
    const getApiParams = useCallback(() => {
        const apiParams = {};
        for (const [key, value] of searchParams.entries()) {
            apiParams[key] = value;
        }
        return apiParams;
    }, [searchParams]);

    // Get clean state (without prefix)
    const getCleanState = useCallback(() => {
        return { ...urlState };
    }, [urlState]);

    // Update state when URL changes (e.g., browser back/forward)
    useEffect(() => {
        setUrlState(initializeState());
    }, [location.search, initializeState]);

    return {
        // Route params
        params,

        // State management
        state: urlState,
        updateState,
        resetState,
        getCleanState,

        // API integration
        apiParams: getApiParams(),

        // Individual state updaters (for convenience)
        setSearch: (search) => updateState({ search }),
        setPage: (page) => updateState({ page }),
        setPageSize: (pageSize) => updateState({ pageSize, page: 0 }), // Reset page when changing page size
        setSort: (sortBy, sortOrder) => updateState({ sortBy, sortOrder }),
        setFilters: (filters) => updateState({ ...filters }),

        // URL utilities
        getCurrentUrl: () => location.pathname + location.search,
        getStateFromUrl: initializeState,
    };
};

// Legacy version for backward compatibility
const useRouteHookLegacy = () => {
    const params = useParams();
    const location = useLocation();

    const getApiParams = () => {
        const searchParams = new URLSearchParams(location.search);
        const apiParams = {};
        for (const [key, value] of searchParams.entries()) {
            apiParams[key] = value;
        }
        return apiParams;
    };

    return { params, apiParams: getApiParams() };
};

export default useRouteHookLegacy;