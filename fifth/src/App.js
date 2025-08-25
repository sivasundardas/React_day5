// // import logo from './logo.svg';
// import './App.css';
// // import EmployeeHOC from './components/Employee HOC/EmployeeHOC';
// // import Example1 from './components/HOC/Example1';
// // import Example2 from './components/HOC/Example2';
// // import Example3 from './components/HOC/Example3';
// // import Example4 from './components/HOC/Example4';
// // // import Example5 from './components/HOC/Example5';
// // // import Employee6 from './components/HOC/Example6';
// //import EmployeeHOC from './components/Employee HOC/EmployeeHOC';
// import WithAuthentication from './components/casestudy/WithAuthenticationithAuthentication';
// import WithValidation from './components/casestudy/WithValidation'; 
// import FeedbackForm from './components/casestudy/FeedbackForm';
// import WithAuthentication from './components/casestudy/WithAuthen



// function App() {
//   return (
//     <div className="App">
//       {/* <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header> */}
//       {/* <Example1/>
//       <Example2/>
//       <Example3/>
//       <Example4/> */}
//       {/* <Example5/>
//       <Example6/> */}
//       {/* <EmployeeHOC/> */}
      
//         <WithAuthentication/>
//         <WithValidation/>
//         <h2>Employee FeedBack</h2>
//         <FeedbackForm/>
//         <WithLogging/>




//     </div>
//   );
// }

// export default App;



















import React from 'react';
 import './App.css';

import FeedbackForm from './components/casestudy/FeedbackForm';
import WithAuthentication from './components/casestudy/WithAuthentication';
import WithValidation from './components/casestudy/WithValidation';
import WithLogging from './components/casestudy/WithLogging';

const EnhancedFeedbackForm = WithAuthentication(
  WithValidation(
    WithLogging(FeedbackForm)
  )
);

function App() {
  return (
    <div>
      <h2>Employee Feedback</h2>
      <FeedbackForm />
      <WithAuthentication/>
      <WithValidation/>
      <WithLogging/>

    </div>
  );
}

export default App;
