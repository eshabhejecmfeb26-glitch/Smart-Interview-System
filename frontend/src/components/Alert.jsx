import React, { useEffect } from 'react';
import { Alert as BootstrapAlert } from 'react-bootstrap';

const Alert = ({ message, type, onClose, autoClose = true }) => {
  useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  if (!message) return null;

  return (
    <div className="alert-container">
      <BootstrapAlert variant={type} onClose={onClose} dismissible>
        {message}
      </BootstrapAlert>
    </div>
  );
};

export default Alert;
