import { Link } from "react-router-dom";
import { useState } from "react";


function Signup() {
    const [username,setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword,setConfirmPassword] = useState("");

    const handleSignup = async (e) => {
      e.preventDefault();

      if (password !== confirmPassword){
        alert("Passwords do not match!");
        return;
      }

      const response = await fetch("http://localhost:5000/users",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          username,
          email,
          password
        })
      });
      const data = await response.json();
      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      alert("Account created successfully!");

      console.log(data);
    }
    
  return (
    <form className="signup-box" onSubmit={handleSignup}>

      <h1>Create Account</h1>
      <p>Welcome to ShopStack!</p>

      <input 
      type="text"
      placeholder="Enter Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      />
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
      <input
       type="password"
       placeholder="Re-Enter password"
       value={confirmPassword}
       onChange={(e)=> setConfirmPassword(e.target.value)}
       />

      <button type="submit">Create Account</button>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}

export default Signup;