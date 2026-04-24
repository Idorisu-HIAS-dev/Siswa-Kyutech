
function SiswaCard({
  nama,
  nilai_pekanan,
  nilai_bulanan,
  nilai_akhir,
  kehadiran,
}) {
  //ini paramter
  const status = nilai_akhir >= 75 && kehadiran >= 85 ? "lulus" : "remedial"; //status adalah nilai lbh atau samdeng 75 dan kehadiran lbh atau samdeng 85 kesimpulannya lulus atau remidi
  return (
    <div
      style={{
        border: "2px solid #f5e907",
        padding: "12px",
        margin: "10px",
        borderRadius: "8px",
        backgroundImage: 'url(./public/citybg.jpg)',
        backdropFilter: "grayscale(100%)", // efek blur untuk membuat teks lebih terbaca
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white", // biar teks kebacalian dengan background
        backgroundColor: "rgba(0,0,0,0.5)",
        backgroundBlendMode: "darken",
        gap: "8px",
      }}
    >
      <h3>{nama} </h3>
      <p>Nilai Akhir: {nilai_akhir} </p>
      <p>Nilai Bulanan: {nilai_bulanan} </p>
      <p>Nilai Pekanan: {nilai_pekanan} </p>
      <p>Kehadiran : {kehadiran} </p>
      <p>Status : {status} </p>
    </div>
  );
}
export default SiswaCard;
