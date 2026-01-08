import React from 'react'
import Button from './components/ui/Button'

const App = () => {
  return (
    <div className='bg-gray-300 h-screen'>
      <div className='w-9/12 mx-auto bg-white p-16 min-h-screen'>
        <h1 className='font-bold text-4xl mb-8'>Large buttons</h1>
        <div className='flex gap-12 items-center flex-wrap'>
          <Button size="lg" theme="primary">Register now</Button>
          <Button size="lg" theme="danger" loading>Register now</Button>
          <Button size="lg" theme="secondary">Register now</Button>
          <Button size="lg" theme="warning">Register now</Button>
          <Button size="lg" theme="info">Register now</Button>
          <Button size="lg" theme="success">Register now</Button>
          <Button size="lg" theme="dark" loading>Register now</Button>
        </div>
      </div>
    </div>
  )
}

export default App
