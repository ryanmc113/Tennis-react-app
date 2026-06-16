import { Link } from "react-router-dom";
// import LoginForm from "./LoginForm";
import keycloak from "../keycloak";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();
    window.addEventListener('load', () => {
        console.log("Dashboard")
        console.log("authenticated:", keycloak.authenticated);
        console.log("access token parsed:", keycloak.tokenParsed);
        console.log("id token parsed:", keycloak.idTokenParsed);
        console.log("party:", keycloak.token);
        if(!keycloak.authenticated){
            console.log("BYE FELICIA")
            navigate("/");
        }
    });

  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <a className="navbar-brand" href="#">Navbar</a>
      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item active">
            <Link to="/login">
              <div className="nav-link">
                Home <span className="sr-only">(current)</span>
              </div>
            </Link>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Link</a>
          </li>
          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
              Dropdown
            </a>
            <div className="dropdown-menu" aria-labelledby="navbarDropdown">
              <a className="dropdown-item" href="#">Action</a>
              <a className="dropdown-item" href="#">Another action</a>
              <div className="dropdown-divider"></div>
              <a className="dropdown-item" href="#">Something else here</a>
            </div>
          </li>
          <li className="nav-item">
            <a className="nav-link disabled" href="#">Disabled</a>
          </li>
        </ul>
        <form className="form-inline my-2 my-lg-0">
          {/* <input className="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search"> */}
          <button className="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
        </form>
        <button type="button" className="btn btn-secondary" onClick={() => keycloak.logout({ redirectUri: "http://localhost:5173/" })}>
            Logout
        </button>
      </div>
    </nav>
      <section id="center">
        <div className="container text-center mt-5">
          <h1>Get started</h1>
          <p>Welcome to the tennis app!</p>
        </div>
      </section>
    </>
  );
}



