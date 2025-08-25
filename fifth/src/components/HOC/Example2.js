import React from 'react'
const witAuth = (WrappedComponent) => {
    return function AuthComponent(props) {
        const isLoggedIn = props.isLoggedIn;
        if (isLoggedIn) {
            return <h2>Please Login to continue</h2>
        }
        return <WrappedComponent {...props} />
    }
}
const Dashboard = () => <h2>Welcome to Dashboard</h2>

const ProtectedDashboard = witAuth(Dashboard);
const Example2 = () => {
  return (
    <div>
        <ProtectedDashboard isLoggedIn={true} />
    </div>
  )
}

export default Example2