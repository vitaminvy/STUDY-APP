import { useSyncExternalStore } from 'react';
import { readToast, subscribeToast } from '../core/toast.js';

export const Toast = () => {
  const { text, on } = useSyncExternalStore(subscribeToast, readToast);
  return (
    <div className={`toast ${on ? 'on' : ''}`} id="toast" role="status">
      {text}
    </div>
  );
};
