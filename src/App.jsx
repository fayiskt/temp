import ReadData from "./components/readData"
import useAuth from "./context/useAuth"
import { useState } from "react"
import ReadReduxData from "./components/readReduxData"
import { useDispatch } from "react-redux"
import { setBlogs , addBlog} from "./features/blogSlice"
import Navbar from "./components/Navbar"
import MainSection from "./components/Main"
import AboutSection from "./components/About"
import ContactOne from "./components/ContactOne"
import ContactTwo from "./components/ContactTwo"
import Footer from "./components/Footer"

function App() {
  const { setUser } = useAuth();
  const [value, setValue] = useState('');
  const[title,setTitle]=useState('');
  const[description,setDescription]=useState('');
  const dispatch = useDispatch();
//   dispatch(setBlogs({
//     title:"t1",
//     description:"d1"
// }));
  return (
    <>
    <Navbar />
    <MainSection />
    <AboutSection />
    <ContactOne />
    <ContactTwo />
    <Footer />
      <h1>context data</h1>
      <form onSubmit={e => {
        e.preventDefault();
        setUser({name: value });
      }}>
      <input type="text" value={value} onChange={e => setValue(e.target.value)} />
      <button type="submit">Set User</button>
      </form>
      <ReadData />
      {""}
      <h1>Redux data</h1>
      <form onSubmit={e => {
        e.preventDefault();
        dispatch(addBlog({
          title,
          description
      }));
      }}>
        <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
        <input type="text" value={description} onChange={e => setDescription(e.target.value)} />
        <button type="submit">Add Blog</button>
      </form>
      <ReadReduxData />
      <button onClick={() => {
        dispatch(setBlogs([{
          title:"Rt1",
          description:"Rd1"
      }]));
      }}>Random Blogs</button>

      

    </>
  )
}

export default App
