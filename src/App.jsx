import { useState } from 'react';
import { motion } from 'framer-motion';

export default function App() {
  const [tab, setTab] = useState('dieta');

  const dieta = [
    { hora: '05h00', refeicao: 'Pré-treino', detalhes: '1 banana (90g) + 15g pasta de amendoim + café preto' },
    { hora: '07h40', refeicao: 'Pós-treino / Café', detalhes: '3 claras + 1 ovo (180g) + 40g aveia + 1 banana + 10g chia + 200ml leite vegetal' },
    { hora: '10h00', refeicao: 'Lanche manhã', detalhes: '150g mamão + 25g castanhas' },
    { hora: '12h30', refeicao: 'Almoço', detalhes: '120g arroz integral + 150g carne magra + 150g legumes + 10g azeite' },
    { hora: '15h30', refeicao: 'Lanche tarde', detalhes: '170g iogurte + 100g fruta ou 40g pão integral' },
    { hora: '17h30', refeicao: 'Jantar', detalhes: '150g carne magra + 100g arroz integral + 150g legumes' },
    { hora: '20h30', refeicao: 'Ceia (opcional)', detalhes: '200ml leite vegetal morno + canela ou 150g mamão + 10g chia' }
  ];

  const treino = [
    { dia: 'Segunda', treino: 'Musculação + Core', duracao: '60min', intensidade: 'Moderada', descricao: 'Grupos grandes + abdômen' },
    { dia: 'Terça', treino: 'Cardio HIIT', duracao: '45min', intensidade: 'Alta', descricao: 'Corrida ou bike (10x1min forte/leve)' },
    { dia: 'Quarta', treino: 'Natação técnica', duracao: '60min', intensidade: 'Leve', descricao: 'Recuperação e técnica' },
    { dia: 'Quinta', treino: 'Full Body', duracao: '60min', intensidade: 'Alta', descricao: 'Circuitos metabólicos' },
    { dia: 'Sexta', treino: 'Cardio longo', duracao: '60–90min', intensidade: 'Moderada', descricao: 'Corrida ou bike contínua' },
    { dia: 'Sábado', treino: 'Brick (bike + corrida)', duracao: '60min', intensidade: 'Moderada', descricao: 'Simulação de triatlo' },
    { dia: 'Domingo', treino: 'Descanso ativo', duracao: '30–40min', intensidade: 'Leve', descricao: 'Caminhada ou alongamento' }
  ];

  const alarmes = [
    '05h00 – Pré-treino',
    '07h40 – Café / Pós-treino',
    '10h00 – Lanche manhã',
    '12h30 – Almoço',
    '15h30 – Lanche tarde',
    '17h30 – Jantar',
    '20h30 – Ceia'
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <motion.h1
        className="text-3xl font-bold mb-6 text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Plano de Dieta e Treino – Gustavo Mataitis
      </motion.h1>

      <div className="flex justify-center mb-4">
        {['dieta', 'treino', 'alarmes'].map((t) => (
          <button
            key={t}
            className={`px-4 py-2 font-semibold mx-1 rounded ${
              tab === t ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'dieta' && (
        <div className="grid gap-4">
          {dieta.map((item, i) => (
            <div key={i} className="p-4 border rounded shadow-sm bg-white">
              <h2 className="font-semibold text-lg">{item.hora} – {item.refeicao}</h2>
              <p className="text-gray-600">{item.detalhes}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'treino' && (
        <div className="grid gap-4">
          {treino.map((item, i) => (
            <div key={i} className="p-4 border rounded shadow-sm bg-white">
              <h2 className="font-semibold text-lg">{item.dia}</h2>
              <p><b>{item.treino}</b> – {item.duracao}, {item.intensidade}</p>
              <p className="text-gray-600">{item.descricao}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'alarmes' && (
        <div className="grid gap-2">
          {alarmes.map((item, i) => (
            <div key={i} className="p-3 border rounded bg-gray-100 text-center font-medium">{item}</div>
          ))}
        </div>
      )}
    </div>
  );
}
