import { Suspense } from 'react'
import './App.css'
import Footer from './Components/Footer/Footer'
import Navbar from './Components/Navbar/Navbar'
import Progress from './Components/Progress/Progress'
import OrderContainer from './Components/OrderContainer/OrderContainer'
import { ToastContainer } from 'react-toastify'

const fetchCards = async () => {
  const res = await fetch("/customer.json")
  return res.json()
}

function App() {
  const cardPromise = fetchCards()


  return (
    <>
      <div className='bg-[#f5f5f5]'>
        <Navbar></Navbar>
        <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
          <OrderContainer cardPromise={cardPromise}></OrderContainer>
        </Suspense>
        <Footer></Footer>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </div>
    </>
  )
}

export default App
