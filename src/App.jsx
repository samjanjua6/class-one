import {BrowserRouter,NavLink,Route,Routes} from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import ErrorPage  from './ErrorPage'
import {UOG,UOGMandi,UOGHafiz} from './UOG'

function App() {

  return (
    <BrowserRouter> 
      <NavLink className={'btn'} to={'/'}>Home</NavLink>
      <NavLink className={'btn'} to={'/about'}>About</NavLink>
      <NavLink className={'btn'} to={'/contact'}>Contact</NavLink>
      <NavLink className={'btn'} to={'/UOG'}>UOG</NavLink>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/UOG' element={<UOG/>}>
          <Route path='UOGMandi' element={<UOGMandi/>}/>
          <Route path='UOGHafiz' element={<UOGHafiz/>}/>
        </Route>

        {/* catch-all should be last so nested and other routes are matched first */}
        <Route path='*' element={<ErrorPage/>}/>

        
      </Routes>
    </BrowserRouter>
  )
}

export default App
