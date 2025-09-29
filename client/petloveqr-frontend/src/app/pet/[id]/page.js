'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';

export default function PetPage() {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [duration, setDuration] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:3000/pet/${id}`)
      .then(res => setPet(res.data))
      .catch(err => console.error(err));
  }, [id]);

  useEffect(() => {
    if (!pet?.startDate) return;

    const interval = setInterval(() => {
      const start = new Date(pet.startDate);
      const now = new Date();
      const diff = new Date(now - start);

      const years = diff.getUTCFullYear() - 1970;
      const months = diff.getUTCMonth();
      const days = diff.getUTCDate() - 1;
      const hours = diff.getUTCHours();
      const minutes = diff.getUTCMinutes();
      const seconds = diff.getUTCSeconds();

      setDuration(`${years} anos, ${months} meses, ${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos`);
    }, 1000);

    return () => clearInterval(interval);
  }, [pet]);

  if (!pet) return <div className="text-center mt-10">Carregando...</div>;

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 to-white flex flex-col items-center justify-center p-6 text-center">
      <img src={pet.photos[0]} alt="Foto do pet" className="rounded-xl w-64 h-64 object-cover mb-4 shadow-lg" />
      <h1 className="text-3xl font-bold text-pink-700">{pet.petName} & {pet.ownerName}</h1>
      <p className="mt-2 text-lg text-gray-700">{pet.message}</p>
      <p className="mt-4 text-pink-600 font-semibold">Juntos há {duration}</p>

      {pet.musicUrl && (
        <audio controls className="mt-6">
          <source src={pet.musicUrl} type="audio/mpeg" />
          Seu navegador não suporta áudio.
        </audio>
      )}
    </main>
  );
}
