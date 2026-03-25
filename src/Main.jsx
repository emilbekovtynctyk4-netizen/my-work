import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Asia from './components/Asia/Asia';
import China from './components/Asia/China';
import Japan from './components/Asia/Japan';
import Korea from './components/Asia/Korea';

import Europe from './components/Europa/Europe';
import France from './components/Europa/France';
import Germany from './components/Europa/Germany';
import Italy from './components/Europa/Italy';



const Main = () => {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path='/asia' element={<Asia />} />
          <Route path='/asia/china' element={<China />} />
          <Route path='/asia/japan' element={<Japan />} />
          <Route path='/asia/korea' element={<Korea />} />

          <Route path='/europe' element={<Europe />} />
          <Route path='/europe/france' element={<France />} />
          <Route path='/europe/germany' element= {<Germany/>}/>
          <Route path='/europe/italy' element={<Italy />} />
        </Routes>   


        <ul style={{display: 'flex', alignItems: 'center', gap: '10px', listStyle: 'none'}}>
            <li><Link style={{background: '#f2adad'}} to="/asia">Asia</Link></li>
            <li><Link style={{background: '#f2adad'}} to="/asia/china">China</Link></li>
            <li><Link style={{background: '#f2adad'}} to="/asia/japan">Japan</Link></li>
            <li><Link style={{background: '#f2adad'}} to="/asia/korea">Korea</Link></li>
                 
            <li><Link style={{background: '#f2adad'}} to="/europe">Europe</Link></li>
            <li><Link style={{background: '#f2adad'}} to="/europe/france">France</Link></li>
            <li><Link style={{background: '#f2adad'}} to="/europe/germany">Germany</Link></li>
            <li><Link style={{background: '#f2adad'}} to="/europe/italy">Italy</Link></li>
        </ul>
      </div>
    </BrowserRouter>
  )
}

export default Main;

