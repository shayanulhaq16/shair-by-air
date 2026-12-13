import { BrowserRouter, Routes, Route } from "react-router";

import Layout from "./layout/Layout";
import Home from "./compenents/Home"
import HowItWorks from "./compenents/HowItWorks"
import Feedback from "./compenents/Feedback";
import FileHome from "./compenents/FileHome";

function App() {

  return (


    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/howitworks" element={<HowItWorks />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/file" element={<FileHome />} />
        </Route>

      </Routes>
    </BrowserRouter>

  )
}

export default App
