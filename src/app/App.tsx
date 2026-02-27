import React from 'react';
import { RouterProvider } from 'react-router';
import { Toaster } from 'sonner';
import { router } from './routes';
import { PatientProvider } from './context/PatientContext';

function App() {
  return (
    <PatientProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </PatientProvider>
  );
}

export default App;