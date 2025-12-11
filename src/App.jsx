import Banner from "./components/Banner";
import Cards from "./components/Cards";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";

const App=()=>{

  return(
    <>
    <div>
      
<header>
  <NavBar/>
</header>


<main>
<Banner/>
</main>

   <section>
     <Cards/>
   </section>

    </div>

    <footer>
       <Footer/>
    </footer>
    
    
    

    </>
  )

}
export default App;