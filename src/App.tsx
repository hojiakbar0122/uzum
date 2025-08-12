import { useRoutes } from "react-router-dom";
import Home from "./pages/home";
import Cart from "./pages/cart";
import Wishlist from "./pages/wishlist";
import About from "./pages/about";
import Header from "./components/header/Header";

const App = () => {
  return (
    <div>
      <div style={{display:"flex", backgroundColor:"#F2F4F7", alignItems:"center", justifyContent:"space-evenly", height:32}}>
            <h3>Toshkent</h3>
            <h3>Topshirish punkitlari</h3>
            <p>Buyurtmangizni 1 kunda bepul yetkazib beramiz!</p>
            <p>Savol-javoblar</p>
            <p>Buyurtmalarim</p>
            <h3>Til</h3>
      </div>
      <div >
        <Header />
        {/* <NavLink to={"/lorem/news/ipsum/about"}>About</NavLink> */}
        {useRoutes([
          { path: "/", element: <Home /> },
          { path: "/cart", element: <Cart /> },
          { path: "/wishlist", element: <Wishlist /> },
          { path: "/lorem/news/ipsum/about", element: <About /> },
        ])}
      </div>
    </div>
  );
};

export default App;
