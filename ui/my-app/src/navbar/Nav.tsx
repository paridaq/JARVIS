import { useEffect } from "react";


const Navbar = () => {

  useEffect(()=>{
    getdetails();
  },[])
  const getdetails = async()=>{
    try{
    const response =await fetch("http://localhost:8080/oauth2/me", {
      credentials: "include",
    });
      const result = await response.json();
    if(response.ok){
    
      localStorage.setItem("name",result.name)
    }
   
    console.log(result);
    }catch{
      console.log("failed to fetch the details"
      )
    }
  }

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
        <a href="/" style={styles.logoLink}>J.A.R.V.I.S.</a>
      </div>
      <div>
        
      </div>
     

      <div style={styles.userActions}>
        <a href="/login" style={styles.actionLink}>SignIn</a>
        <a href="/register" style={styles.actionLink}>SignUp</a>
        <a href="http://localhost:8080/oauth2/authorization/google" style={styles.actionLink}>Login with google</a>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e0e0e0",
    fontFamily: "Arial, sans-serif",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  logoLink: {
    color: "#000000",
    textDecoration: "none",
  },
  menu: {
    display: "flex",
    gap: "20px",
  },
  menuLink: {
    color: "#333333",
    textDecoration: "none",
    padding: "5px 10px",
    borderRadius: "3px",
    transition: "background-color 0.2s",
  },
  userActions: {
    display: "flex",
    gap: "15px",
  },
  actionLink: {
    color: "#0066cc",
    textDecoration: "none",
    padding: "5px 10px",
    border: "1px solid #0066cc",
    borderRadius: "3px",
    transition: "background-color 0.2s",
  },
};

export default Navbar;