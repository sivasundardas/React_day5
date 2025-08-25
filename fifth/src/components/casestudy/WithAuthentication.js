import React from 'react';

const WithAuthentication = (WrappedComponent) => {
  return function WithAuthenticationComponent(props) {
    const isLoggedIn = !!localStorage.getItem("user"); // Replace with real auth check
    if (!isLoggedIn) {
      return <div>Please log in to access this form.</div>;
    }
    return <WrappedComponent {...props} />;
  };
};

export default WithAuthentication;
