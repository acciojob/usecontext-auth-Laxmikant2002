import React from 'react';
import '../styles/App.css';
import { AuthProvider } from '../contexts/AuthContext';
import Auth from './Auth';

const App = () => {
  return (
    <AuthProvider>
      <div>
        <Auth />
      </div>
    </AuthProvider>
  )
}

export default App;