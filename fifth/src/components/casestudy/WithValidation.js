import React, { useState } from 'react';

const WithValidation = (WrappedComponent) => {
  return function WithValidationComponent(props) {
    const [error, setError] = useState('');

    const validate = (fields) => {
      for (let key in fields) {
        if (!fields[key]) {
          setError(`Please fill the "${key}" field.`);
          return false;
        }
      }
      setError('');
      return true;
    };

    return (
      <>
        <WrappedComponent {...props} validate={validate} />
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </>
    );
  };
};

export default WithValidation;
