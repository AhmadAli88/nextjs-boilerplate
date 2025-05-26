'use client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/lib/store';
import { LoaderPageWithoutBG } from '@/components/ui/Loader';

export default function ReduxProvider({ children }) {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoaderPageWithoutBG />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}

