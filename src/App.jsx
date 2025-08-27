import Create from './components/Create';
import Show from './components/Show';
import ShowProfesores from './components/ShowProfesores';


const App = () => {




  return (
    <div className="container">

    <div className='row '>
      <Show />
      <Create />
      {/* <ShowProfesores /> */}
      
    </div>

    </div>
  )
}

export default App;
