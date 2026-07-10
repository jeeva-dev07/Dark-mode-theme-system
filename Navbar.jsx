import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";


function Navbar() {

  const { cartItems } = useCart();

  const { user, logout } = useAuth();

  const { theme, toggleTheme } = useTheme();

  const navigate = useNavigate();



  const totalItems =
    cartItems?.reduce(
      (sum, item) =>
        sum + Number(item.quantity || item.qty || 1),
      0
    ) || 0;




  const handleLogout = () => {

    logout();

    navigate("/login");

  };



  return (

    <nav style={styles.nav}>


      <Link
        to="/"
        style={styles.logo}
      >
        🛒 ShopMart
      </Link>




      <div style={styles.links}>


        <Link
          to="/"
          style={styles.link}
        >
          Home
        </Link>




        {user && (

          <>

            <Link
              to="/orders"
              style={styles.link}
            >
              Orders
            </Link>



            <Link
              to="/cart"
              style={styles.cart}
            >

              Cart 🛒


              {
                totalItems > 0 && (

                  <span style={styles.badge}>
                    {totalItems}
                  </span>

                )
              }

            </Link>


          </>

        )}






        {
          user?.role === "admin" && (

            <>

              <Link
                to="/admin/products"
                style={styles.link}
              >
                Admin Products
              </Link>


              <Link
                to="/admin/orders"
                style={styles.link}
              >
                Admin Orders
              </Link>


            </>

          )
        }





        <button
          onClick={toggleTheme}
          style={styles.themeBtn}
        >

          {theme === "light" ? "🌙" : "☀️"}

        </button>





        {!user ? (

          <>

            <Link
              to="/login"
              style={styles.link}
            >
              Login
            </Link>


            <Link
              to="/register"
              style={styles.link}
            >
              Register
            </Link>


          </>


        ) : (


          <div style={styles.userBox}>


            <span style={styles.user}>
              👋 {user.name}
            </span>



            <button
              onClick={handleLogout}
              style={styles.logoutBtn}
            >

              Logout

            </button>



          </div>


        )}


      </div>


    </nav>

  );

}


export default Navbar;





const styles = {


nav: {

 display:"flex",

 justifyContent:"space-between",

 alignItems:"center",

 padding:"12px 20px",

 position:"sticky",

 top:0,

 zIndex:1000,

 background:"var(--navbar-bg)",

 borderBottom:"1px solid var(--border-color)",

},




logo: {

 textDecoration:"none",

 fontSize:"22px",

 fontWeight:"bold",

 color:"var(--text-primary)",

},




links: {

 display:"flex",

 alignItems:"center",

 gap:"15px",

},




link: {

 textDecoration:"none",

 fontSize:"14px",

 color:"var(--text-primary)",

},




cart: {

 textDecoration:"none",

 position:"relative",

 color:"var(--text-primary)",

},




badge: {

 background:"#ef4444",

 color:"#ffffff",

 borderRadius:"50%",

 padding:"2px 7px",

 fontSize:"12px",

 marginLeft:"5px",

},




userBox: {

 display:"flex",

 alignItems:"center",

 gap:"10px",

},




user: {

 fontWeight:"bold",

 fontSize:"14px",

 color:"var(--text-primary)",

},




themeBtn: {

 background:"var(--btn-primary)",

 color:"var(--btn-text)",

 border:"none",

 padding:"8px 12px",

 borderRadius:"6px",

 cursor:"pointer",

},




logoutBtn: {

 background:"#ef4444",

 color:"#ffffff",

 border:"none",

 padding:"8px 12px",

 borderRadius:"6px",

 cursor:"pointer",

},


};