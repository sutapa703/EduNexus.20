import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  return (
    <div style={page}>
      <div style={card}>
        <h1>EduNexus</h1>
        <h3>Login</h3>

        <input style={input} placeholder="Email" />
        <input style={input} type="password" placeholder="Password" />

        <button style={btn} onClick={() => nav("/role")}>Login</button>

        <p>
          New user? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}

const page={background:"#081a33",minHeight:"100vh",display:"flex",justifyContent:"center",alignItems:"center"};
const card={background:"white",padding:"35px",width:"350px",borderRadius:"15px",textAlign:"center",boxShadow:"0 0 25px rgba(0,0,0,0.4)"};
const input={width:"100%",padding:"12px",margin:"10px 0",borderRadius:"8px",border:"1px solid #ccc"};
const btn={width:"100%",padding:"12px",background:"#081a33",color:"white",border:"none",borderRadius:"8px",marginTop:"10px"};