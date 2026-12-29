import { useEffect, useState } from 'react';
import { api, errorMessage } from './api.js';

// Loads data from our backend when a page opens.
// Returns { loading }, then { data } or { error }.
export function useLoad(path) {
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    let pageIsOpen = true;
    setState({ loading: true });
    api
      .get(path)
      .then((response) => pageIsOpen && setState({ data: response.data }))
      .catch((failure) => pageIsOpen && setState({ error: errorMessage(failure) }));
    return () => {
      pageIsOpen = false;
    };
  }, [path]);

  return state;
}
