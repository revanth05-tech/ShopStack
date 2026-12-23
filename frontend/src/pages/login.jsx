import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handlelogin = async (e) => {
    e.preventDefault();

    const response = await fetch(`http://localhost:3000/users?email=${email}`);

    const data = await response.json();

    if (data.length === 0){
      alert("User not Found!");
      return;
    }


    if (data[0].password !== password){
      alert("Incorrect password!");
      return;
    }


    setEmail("");
    setPassword("");

    alert("Login Succesfull");
    navigate("/home");
  };

  return (
    <form className="login-box" onSubmit={handlelogin}>
      <h1>WelCome To ShopStack</h1>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button>Login</button>
    <p>
  Don't have an account? <Link to="/signup">Sign Up</Link>
    </p>
    </form>
  );
}

export default Login;