import React from 'react'

const withBorder = (WrappedComponent) => {
    return (props) => {
        return (
            <div style={{ border: '2px solid black', padding: '10px' }}>    
                <WrappedComponent {...props} />
            </div>
        )
    }
}

const Message = ({ text }) => {
    return <p>{text}</p>
    }

const MessageWithBorder = withBorder(Message);


const Example1 = () => {
  return (
    <div>
        <MessageWithBorder text="Hello, this is inside HOC!" />
    </div>
  )
}

export default Example1