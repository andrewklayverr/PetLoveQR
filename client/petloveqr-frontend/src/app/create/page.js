'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function CreatePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    petName: '',
    ownerName: '',
    startDate: '',
    message: '',
    musicUrl: '',
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePhoto = (e) => {
    setForm(prev => ({ ...prev, photo: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData();
  data.append('petName', form.petName);
  data.append('ownerName', form.ownerName);
  data.append('startDate', form.startDate);
  data.append('message', form.message);
  data.append('musicUrl', form.musicUrl);
  data.append('photo', form.photo); 

  try {
    const res = await axios.post('http://localhost:3000/pet/create', data);
    const petId = res.data.id;
    router.push(`/pet/${petId}`);
  } catch (err) {
    console.error('Erro ao criar pet:', err);
  }
};

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4 text-pink-700">Crie seu PetLoveQR</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
        <input name="petName" placeholder="Nome do pet" onChange={handleChange} className="input" required />
        <input name="ownerName" placeholder="Seu nome" onChange={handleChange} className="input" required />
        <input type="date" name="startDate" onChange={handleChange} className="input" required />
        <textarea name="message" placeholder="Mensagem personalizada" onChange={handleChange} className="input" required />
        <input type="url" name="musicUrl" placeholder="URL da música (opcional)" onChange={handleChange} className="input" />
        <input type="file" accept="image/*" onChange={handlePhoto} className="input" required />
        <button type="submit" className="bg-pink-600 text-white py-2 px-4 rounded hover:bg-pink-700">Criar meu site</button>
      </form>
    </main>
  );
}
