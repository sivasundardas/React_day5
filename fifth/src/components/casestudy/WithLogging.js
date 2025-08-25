import React, { useEffect } from 'react';

const WithLogging = (WrappedComponent) => {
  return function WithLoggingComponent(props) {
    const logAction = (action) => {
      console.log('Logging:', action);
    };

    useEffect(() => {
      logAction('Form Opened');
    }, []);

    return <WrappedComponent {...props} logAction={logAction} />;
  };
};

export default WithLogging;
