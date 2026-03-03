import React from 'react';
import { NavigationProvider } from './context/NavigationContext';

export default function App() {
  return (
    <NavigationProvider>
      <div style={{ padding: '40px', color: '#fff' }}>
        <h1>Navigation Provider Installed</h1>
      </div>
    </NavigationProvider>
  );
}
