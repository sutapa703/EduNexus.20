export default function AdminDashboard() {
  return (
    <div style={layout}>
      <div style={sidebar}>
        <h2>EduNexus</h2>
        <p>Dashboard</p>
        <p>Students</p>
        <p>Teachers</p>
        <p>Reports</p>
      </div>

      <div style={content}>
        <div style={navbar}>Admin Dashboard</div>

        <div style={grid}>
          <div style={box}>Add Student</div>
          <div style={box}>Edit Records</div>
          <div style={box}>Delete Student</div>
          <div style={box}>Analytics</div>
        </div>
      </div>
    </div>
  );
}

const layout={display:"flex",minHeight:"100vh",background:"#f4f7fb"};
const sidebar={width:"220px",background:"#081a33",color:"white",padding:"20px"};
const content={flex:1,padding:"20px"};
const navbar={background:"white",padding:"15px",borderRadius:"10px",marginBottom:"20px"};
const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:"20px"};
const box={background:"white",padding:"20px",borderRadius:"12px",boxShadow:"0 4px 10px rgba(0,0,0,0.1)",textAlign:"center"};