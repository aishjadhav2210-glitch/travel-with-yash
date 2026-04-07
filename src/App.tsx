
import travel from './assets/travel.jpg'
import './App.css'

function App() {

  return (
    <div style={{display : 'grid', placeItems : 'center'}}>
      <p style={{fontFamily: 'Montserrat'}}>ShreeGaneshay namha</p>
    <p style={{fontFamily: 'Montserrat'}}>Lets travel with Yash</p>
    <img src={travel} alt='No image' width={400} height={400}/>
    </div>
  )
}

export default App
