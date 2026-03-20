import { Toaster } from 'sonner';

export function Toast() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: 'rgba(18, 18, 24, 0.95)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#f5f5f7',
          backdropFilter: 'blur(20px)',
        },
      }}
    />
  );
}
