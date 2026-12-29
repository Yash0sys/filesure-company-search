import { useEffect, useState } from 'react';

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  return {
    query: (params.get('q') ?? '').slice(0, 100),
    state: params.get('state') ?? '',
    status: params.get('status') ?? '',
  };
}

export function useUrlState() {
  const [urlState, setUrlState] = useState(readUrlState);

  useEffect(() => {
    const params = new URLSearchParams();
    if (urlState.query) params.set('q', urlState.query);
    if (urlState.state) params.set('state', urlState.state);
    if (urlState.status) params.set('status', urlState.status);
    const search = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`);
  }, [urlState]);

  return [urlState, setUrlState];
}
