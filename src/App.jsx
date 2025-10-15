import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from './components/Home.jsx'
import About from './components/About.jsx';
import Blog from './components/Blog.jsx'
import Contact from './components/Contact.jsx'
import SignIn from './components/SignIn.jsx'
import Products from "./products/Products.jsx"
import Footer from "./components/Footer.jsx"
import SinglePost from "./components/SinglePost.jsx";
function App() {
  return (
    <>
      <BrowserRouter>
       <Navbar />  
      <Routes>
        <Route exact path="/" element={<Home />}></Route>
        <Route exact path="/about" element={<About/>}>About</Route>
        <Route exact path="/blog" element={<Blog />}>Blog</Route>
        <Route exact path="/product" element={<Products />}>Product</Route>
        <Route exact path="/contact" element={<Contact />}></Route>
        <Route exact path="/login" element={<SignIn />}></Route>
        <Route exact path="/post/:id" element={<SinglePost />}></Route>
      </Routes>
      </BrowserRouter>  
      <Footer/>
    </>
  )
}
export default App
