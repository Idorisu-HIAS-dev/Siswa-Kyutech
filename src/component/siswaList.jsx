import SiswaCard from "./siswaCard";

function siswaList({ data }) {
  return (
    <div>
      {data.map((siswa, index) => (
        <SiswaCard key={index} {...siswa} />
      ))}
    </div>
  );
}

export default siswaList;
