import { BrowserRouter, Routes, Route } from "react-router";

import Layout from "./layout/Layout";
import Home from "./home/Home"
import HowItWorks from "./compenents/HowItWorks"

function App() {

  return (


    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/howitworks" element={<HowItWorks />} />
        </Route>

      </Routes>
    </BrowserRouter>

  )
}

export default App
