import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate(); 
  function goContact() {
    navigate("/contact");
  }

  return (
    <div>
      <p>Page Home</p>
      <button onClick={goContact}>Aller vers Contact</button>
    </div>
  );
}
