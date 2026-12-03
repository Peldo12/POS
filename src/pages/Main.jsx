import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import ThreeList from '../components/ThreeList';
import Button from '../components/Button';

const Main = ({ setToast }) => {
  const navigate = useNavigate();

  function handleToLogin(params) {
    navigate('/login');
  }
  return (
    <div className="flex items-center justify-center flex-col h-dvh">
      <h1 className="flex justify-center p-2.5 m-2.5 bg-violet-500 hover:bg-violet-300 transition-all text-2xl">
        Welcome to POS Frontend
      </h1>
      <Button onClick={handleToLogin}>Get started</Button>
    </div>
  );
};

export default Main;
