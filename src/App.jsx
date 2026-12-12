// створити невеликий додаток в якому буде компонент GalleryItem, який буде отримувати пропси title, price, author, quantity  та вбудовуватися в компонент Gallery.  
// Gallery буде отримувати пром items та вбудовуватися в App.
import './App.css'
import Gallery from './components/Gallery'
import paintings from "../paintings.json"
function App() {


  return (
    <>
      <Gallery data={paintings} />
      
    </>
  )
}

export default App
