import { useState } from 'react';

function App() {
  const [items, setItems] = useState([
    "Belajar React",
    "Mengerjakan Praktikum",
    "Riview Materi",
  ]);
  const [showList, setshowList] = useState(true);


  return (
    <div>
     <h3>Daftar Aktivitas</h3>
     {showList && (
       <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
       </ul>
     )}
     {items.length === 0 ? (
      <p>Data Tidak tersedia</p>
      ) : (
        <p>Jumlah aktivitas: {items.length}</p>
      )}
      <button onClick={() => setshowList(!showList)}>
        {showList ? "Sembunyikan" : "Tampilkan"}
      </button>
    </div>
  );
}

export default App;
