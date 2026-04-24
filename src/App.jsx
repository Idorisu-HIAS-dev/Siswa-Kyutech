import SiswaList from "./component/siswaList";
import "./App.css";

function App() {
  const dataSiswaKyuTech = [
    {
      nama: "Sahid",
      nilai_pekanan: 80,
      nilai_bulanan: 85,
      nilai_akhir: 82,
      kehadiran: 90,
    },
    {
      nama: "Karima",
      nilai_pekanan: 70,
      nilai_bulanan: 65,
      nilai_akhir: 68,
      kehadiran: 85,
    },
    {
      nama: "Elfatih",
      nilai_pekanan: 90,
      nilai_bulanan: 92,
      nilai_akhir: 91,
      kehadiran: 75,
    },
    {
      nama: "Evicenna",
      nilai_pekanan: 88,
      nilai_bulanan: 85,
      nilai_akhir: 86,
      kehadiran: 100,
    },
  ];

  return (
    <div
      style={{ padding: "20px", borderRadius: "12px", border: "2px blue",margin: "20px", backgroundColor: "#f0f8ff" }}
    >
      <h1 style={{color:"black",marginBottom:"52px"}}>❄️Dashboard Scholar❄️</h1>
      <SiswaList data={dataSiswaKyuTech}/>

    </div>
  );
}

export default App;
