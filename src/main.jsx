
import { createRoot } from 'react-dom/client';
import {Provider} from './context/Provider.jsx';


import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')).render(



 <Provider>
       <App />
 </Provider>

   
   
    

)
