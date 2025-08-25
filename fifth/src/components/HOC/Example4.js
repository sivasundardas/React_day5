import React, { useEffect } from 'react';

const withLogger = (WrappedComponent) => {
  return function LoggerComponent(props) {
    useEffect(() => {
      console.log("Props received: ", props);
    });
    return <WrappedComponent {...props} />;
  };
};

const Profile = ({ name }) => <h2>Hello, {name}</h2>;

const ProfileWithLogger = withLogger(Profile);

const Example4 = () => {
  return (
    <div>
      <ProfileWithLogger name="DAS" />
    </div>
  );
};

export default Example4