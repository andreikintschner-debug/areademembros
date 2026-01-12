import React from 'react';
import { 
  Dumbbell, 
  TrendingUp, 
  Activity, 
  Zap, 
  Apple, 
  Flame, 
  Timer, 
  Camera, 
  Book, 
  Brain,
  Layout,
  Calculator
} from 'lucide-react';
import { Module, Lesson } from './types';

const generateLessons = (count: number, moduleName: string): Lesson[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${moduleName}-lesson-${i + 1}`,
    title: `Aula ${i + 1}: ${moduleName} - Parte ${i + 1}`,
    duration: `${Math.floor(Math.random() * 10) + 5}:00`,
    thumbnail: `https://picsum.photos/seed/${moduleName}${i}/320/180`,
    status: i === 0 ? 'completed' : i === 1 ? 'in_progress' : 'not_started',
  }));
};

const MODULE_1_LESSONS: Lesson[] = [
  {
    id: 'm1-l1',
    title: 'FAÇA ISSO antes de cada treino (5 MIN de aquecimento)',
    duration: '05:00',
    thumbnail: 'https://img.youtube.com/vi/hi7q7-N3fE4/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/hi7q7-N3fE4',
    status: 'completed',
  },
  {
    id: 'm1-l2',
    title: '10MIN ROTINA MATINAL - ALONGAMENTO E MOBILIDADE',
    duration: '10:00',
    thumbnail: 'https://img.youtube.com/vi/CS0UOeyLKNA/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/CS0UOeyLKNA',
    status: 'in_progress',
  },
  {
    id: 'm1-l3',
    title: 'A Rotina de MOBILIDADE mais SIMPLES e POTENTE pro seu Corpo',
    duration: '12:00',
    thumbnail: 'https://img.youtube.com/vi/43UVgDJmZeU/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/43UVgDJmZeU',
    status: 'not_started',
  },
  {
    id: 'm1-l4',
    title: 'AQUECIMENTO para Treino Puxar ou Empurrar',
    duration: '04:00',
    thumbnail: 'https://img.youtube.com/vi/AVthNoOh90c/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/AVthNoOh90c',
    status: 'not_started',
  }
];

const MODULE_2_LESSONS: Lesson[] = [
  {
    id: 'm2-l1',
    title: 'Exercício de Canoinha (HOLLOW BODY) Técnica de execução, Progressão e erros comuns - Calistenia #01',
    duration: '08:42',
    thumbnail: 'https://img.youtube.com/vi/vETkyYQ4bf0/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/vETkyYQ4bf0',
    status: 'not_started',
  },
  {
    id: 'm2-l2',
    title: 'HOLLOW - Exercício de Canoinha - Como fazer e Progressões - Parte 2 - Calistenia #02',
    duration: '07:15',
    thumbnail: 'https://img.youtube.com/vi/5Q7fGLlObXQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/5Q7fGLlObXQ',
    status: 'not_started',
  },
  {
    id: 'm2-l3',
    title: 'Exercício de ativação do Core - Progressão e Educativos - Arch Body / Superman -TEF Calistenia #03',
    duration: '06:30',
    thumbnail: 'https://img.youtube.com/vi/DbIaxFa6kuE/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/DbIaxFa6kuE',
    status: 'not_started',
  },
  {
    id: 'm2-l4',
    title: 'FAÇA ESSAS ATIVAÇÕES e MELHORE sua técnica de Pull Up, Push up, Handstand, Dip - TEF Calistenia #06',
    duration: '09:20',
    thumbnail: 'https://img.youtube.com/vi/sLUmu2wME7w/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/sLUmu2wME7w',
    status: 'not_started',
  },
  {
    id: 'm2-l5',
    title: 'Divisão de Treino de Calistenia - Iniciante / Intermediário e Avançado - TEF Calistenia #08',
    duration: '11:05',
    thumbnail: 'https://img.youtube.com/vi/feQcHuSKCNg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/feQcHuSKCNg',
    status: 'not_started',
  },
  {
    id: 'm2-l6',
    title: 'Push up / Flexão de braços - Progressão de Treino Principiante - TEF Calistenia #11',
    duration: '08:50',
    thumbnail: 'https://img.youtube.com/vi/qjS5qW4b9oQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/qjS5qW4b9oQ',
    status: 'not_started',
  },
  {
    id: 'm2-l7',
    title: 'Barra Fixa / Pull-up progressão de Treino de Costas - TEF Calistenia #10',
    duration: '10:12',
    thumbnail: 'https://img.youtube.com/vi/Zj_Caa7EHVM/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/Zj_Caa7EHVM',
    status: 'not_started',
  }
];

const MODULE_3_LESSONS: Lesson[] = [
  {
    id: 'm3-l1',
    title: 'Push up / Flexão de braço - Como fazer corretamente e erros comuns - TEF Calistenia #04',
    duration: '09:15',
    thumbnail: 'https://img.youtube.com/vi/bNXoDabZScA/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/bNXoDabZScA',
    status: 'not_started',
  },
  {
    id: 'm3-l2',
    title: 'Pull up / Barra Fixa - Técnica correta para iniciantes e erros comuns - TEF Calistenia #05',
    duration: '10:40',
    thumbnail: 'https://img.youtube.com/vi/g3oZUxvEefU/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/g3oZUxvEefU',
    status: 'not_started',
  },
  {
    id: 'm3-l3',
    title: 'Agachamento - Técnica Correta e Erros Comuns - TEF Calistenia #07',
    duration: '08:20',
    thumbnail: 'https://img.youtube.com/vi/0of-AcGPLUg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/0of-AcGPLUg',
    status: 'not_started',
  },
  {
    id: 'm3-l4',
    title: 'Prancha Abdominal - Ativação correta e erros comuns - TEF Calistenia #09',
    duration: '06:55',
    thumbnail: 'https://img.youtube.com/vi/-MIA2k0bzxg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/-MIA2k0bzxg',
    status: 'not_started',
  },
  {
    id: 'm3-l5',
    title: 'Paralelas (DIPS) - Técnica correta e erros comuns - TEF Calistenia #12',
    duration: '09:50',
    thumbnail: 'https://img.youtube.com/vi/qcjIfF8iM_E/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/qcjIfF8iM_E',
    status: 'not_started',
  },
  {
    id: 'm3-l6',
    title: 'L-SIT - Progressão de treino e técnica correta - TEF Calistenia #13',
    duration: '07:30',
    thumbnail: 'https://img.youtube.com/vi/0_FJXqkNtrA/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/0_FJXqkNtrA',
    status: 'not_started',
  },
  {
    id: 'm3-l7',
    title: 'Barra Australiana (Australian Pull-up) Técnica de execução e erros comuns - Calistenia #14',
    duration: '08:12',
    thumbnail: 'https://img.youtube.com/vi/foj_QmEfUqE/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/foj_QmEfUqE',
    status: 'not_started',
  },
  {
    id: 'm3-l8',
    title: 'Treino de PERNAS em casa (Calistenia) Iniciante / Intermediário e Avançado - TEF Calistenia #15',
    duration: '11:25',
    thumbnail: 'https://img.youtube.com/vi/BRHPS4Y_wgc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/BRHPS4Y_wgc',
    status: 'not_started',
  }
];

const MODULE_4_LESSONS: Lesson[] = [
  {
    id: 'm4-l1',
    title: 'Front Lever Progressão de Treino - TEF Calistenia #20',
    duration: '12:30',
    thumbnail: 'https://img.youtube.com/vi/fUhdhJPMKXc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/fUhdhJPMKXc',
    status: 'not_started',
  },
  {
    id: 'm4-l2',
    title: 'Como fazer Handstand (Parada de mão) - Tutorial Iniciantes - Parte 1 - TEF Calistenia #21',
    duration: '15:45',
    thumbnail: 'https://img.youtube.com/vi/r6IYKS7741s/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/r6IYKS7741s',
    status: 'not_started',
  },
  {
    id: 'm4-l3',
    title: 'Esses exercícios vão melhorar o seu Front Lever - TEF Calistenia #23',
    duration: '08:50',
    thumbnail: 'https://img.youtube.com/vi/5r4-P3QIvlI/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/5r4-P3QIvlI',
    status: 'not_started',
  },
  {
    id: 'm4-l4',
    title: 'Como treinar a entrada de Handstand - TEF Calistenia #24',
    duration: '10:12',
    thumbnail: 'https://img.youtube.com/vi/BviBswS4lyc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/BviBswS4lyc',
    status: 'not_started',
  },
  {
    id: 'm4-l5',
    title: 'Treino de saída do Handstand - Como treinar parada de Mão com Segurança - TEF Calistenia #25',
    duration: '09:35',
    thumbnail: 'https://img.youtube.com/vi/-v_N1uI1Mjk/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/-v_N1uI1Mjk',
    status: 'not_started',
  },
  {
    id: 'm4-l6',
    title: 'Back Extension - Exercício base para Planche, Back Lever, Dragon Flag - TEF Calistenia #26',
    duration: '07:20',
    thumbnail: 'https://img.youtube.com/vi/uQH7ClFUYjQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/uQH7ClFUYjQ',
    status: 'not_started',
  },
  {
    id: 'm4-l7',
    title: 'Russian Push Up - Um dos melhores educativos para o Muscle Up - TEF Calistenia #27',
    duration: '11:15',
    thumbnail: 'https://img.youtube.com/vi/Xp3V6mehoRM/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/Xp3V6mehoRM',
    status: 'not_started',
  },
  {
    id: 'm4-l8',
    title: 'Melhore seu FRONT LEVER com ESTE EXERCÍCIO - Ice Cream Maker - TEF Calistenia #28',
    duration: '06:50',
    thumbnail: 'https://img.youtube.com/vi/dphlzKmhPeA/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/dphlzKmhPeA',
    status: 'not_started',
  },
  {
    id: 'm4-l9',
    title: 'Treino de Empurrar - Peito, Tríceps e Deltoide Anterior - TEF Calistenia #29',
    duration: '14:20',
    thumbnail: 'https://img.youtube.com/vi/9Ruwtj2GawY/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/9Ruwtj2GawY',
    status: 'not_started',
  }
];

const MODULE_5_LESSONS: Lesson[] = [
  {
    id: 'm5-l1',
    title: 'Progressão de Treino para Back Lever - TEF Calistenia #30',
    duration: '10:45',
    thumbnail: 'https://img.youtube.com/vi/7VwBXmWnV3c/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/7VwBXmWnV3c',
    status: 'not_started',
  },
  {
    id: 'm5-l2',
    title: 'Progressão de Treino para Front Lever - TEF Calistenia #31',
    duration: '11:20',
    thumbnail: 'https://img.youtube.com/vi/IzJnhY2mMOI/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/IzJnhY2mMOI',
    status: 'not_started',
  },
  {
    id: 'm5-l3',
    title: 'Isso vai fazer você ter mais controle no Handstand - TEF Calistenia #32',
    duration: '08:55',
    thumbnail: 'https://img.youtube.com/vi/JlJ4fXKJqB4/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/JlJ4fXKJqB4',
    status: 'not_started',
  },
  {
    id: 'm5-l4',
    title: 'Pullover da Calistenia - Como fazer a Oitava na Barra? - TEF Calistenia #35',
    duration: '09:40',
    thumbnail: 'https://img.youtube.com/vi/tOHpWQGS1Bk/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/tOHpWQGS1Bk',
    status: 'not_started',
  },
  {
    id: 'm5-l5',
    title: 'Como treinar para fazer L-Sit e Esquadros para Handstand à Força - TEF Calistenia #36',
    duration: '12:15',
    thumbnail: 'https://img.youtube.com/vi/xTK2X8x7k8w/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/xTK2X8x7k8w',
    status: 'not_started',
  },
  {
    id: 'm5-l6',
    title: 'Hollow Press - Um dos melhores Educativos da Calistenia - TEF Calistenia #37',
    duration: '07:50',
    thumbnail: 'https://img.youtube.com/vi/ZQKNiTCXCnY/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/ZQKNiTCXCnY',
    status: 'not_started',
  },
  {
    id: 'm5-l7',
    title: 'Tutorial Iniciante - Como fazer o Muscle Up na Barra - TEF Calistenia #38',
    duration: '14:30',
    thumbnail: 'https://img.youtube.com/vi/2xOOpaWl9iA/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/2xOOpaWl9iA',
    status: 'not_started',
  },
  {
    id: 'm5-l8',
    title: 'Progressão de Treino - Negativa de Front Lever - TEF CAlistenia #40',
    duration: '10:10',
    thumbnail: 'https://img.youtube.com/vi/2q0mLWuASFc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/2q0mLWuASFc',
    status: 'not_started',
  },
  {
    id: 'm5-l9',
    title: 'Muscle Up na Argola (Ring MU) - Progressão Muscle-up Restrito - TEF Calistenia #41',
    duration: '13:05',
    thumbnail: 'https://img.youtube.com/vi/3D8Dh1UQvDA/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/3D8Dh1UQvDA',
    status: 'not_started',
  }
];

const MODULE_8_LESSONS: Lesson[] = [
  {
    id: 'm8-l1',
    title: '⚜️ EU FAÇO O QUE AMO | Motivacional Bodybuilding',
    duration: '06:40',
    thumbnail: 'https://img.youtube.com/vi/imOXcpIdn0E/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/imOXcpIdn0E',
    status: 'completed',
  },
  {
    id: 'm8-l2',
    title: '⚜️ EU SOU O MELHOR, SOU CAMPEÃO | Motivacional Bodybuilding',
    duration: '07:15',
    thumbnail: 'https://img.youtube.com/vi/y1xnp2wgKSo/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/y1xnp2wgKSo',
    status: 'in_progress',
  },
  {
    id: 'm8-l3',
    title: '⚜️ MELHORE TODOS OS DIAS, AGORA! | Motivacional Bodybuilding',
    duration: '05:50',
    thumbnail: 'https://img.youtube.com/vi/IxFVpLSI-eY/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/IxFVpLSI-eY',
    status: 'not_started',
  },
  {
    id: 'm8-l4',
    title: '⚜️ TODOS DIAS VOCÊ FAZ UMA ESCOLHA | Motivacional Bodybuilding',
    duration: '08:12',
    thumbnail: 'https://img.youtube.com/vi/7MmI20lvBEY/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/7MmI20lvBEY',
    status: 'not_started',
  },
  {
    id: 'm8-l5',
    title: '⚜️ TENENTE BRENO - ACREDITE NOS SEUS SONHOS | Motivacional Bodybuilding',
    duration: '09:30',
    thumbnail: 'https://img.youtube.com/vi/qw7SGyrEUx4/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/qw7SGyrEUx4',
    status: 'not_started',
  },
  {
    id: 'm8-l6',
    title: "⚜️ TEM QUE TER ''UM PORQUÊ'' | Motivacional Bodybuilding",
    duration: '06:25',
    thumbnail: 'https://img.youtube.com/vi/wbCvxnM3fzI/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/wbCvxnM3fzI',
    status: 'not_started',
  },
  {
    id: 'm8-l7',
    title: '⚜️ FAÇA SUA JORNADA VALE A PENA | Motivacional Bodybuilding',
    duration: '10:05',
    thumbnail: 'https://img.youtube.com/vi/QUZzwDRACFQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/QUZzwDRACFQ',
    status: 'not_started',
  }
];

const MODULE_11_LESSONS: Lesson[] = [
  {
    id: 'm11-l1',
    title: 'FLEXÃO DE BRAÇOS DO ZERO - SUPER INICIANTE!',
    duration: '08:45',
    thumbnail: 'https://img.youtube.com/vi/p40Ky9LMgG0/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/p40Ky9LMgG0',
    status: 'not_started',
  },
  {
    id: 'm11-l2',
    title: 'Dicas para aplicar o agachamento correto',
    duration: '05:30',
    thumbnail: 'https://img.youtube.com/vi/s7i94Okznns/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/s7i94Okznns',
    status: 'not_started',
  },
  {
    id: 'm11-l3',
    title: 'Tutorial Prancha Dinâmica | O Exercício Para Definir a Barriga',
    duration: '06:15',
    thumbnail: 'https://img.youtube.com/vi/F1bv4QK1xBg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/F1bv4QK1xBg',
    status: 'not_started',
  },
  {
    id: 'm11-l4',
    title: 'Australian Pull Up (Bodyweight Row)',
    duration: '04:50',
    thumbnail: 'https://img.youtube.com/vi/bHO0A4ZF_Zg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/bHO0A4ZF_Zg',
    status: 'not_started',
  },
  {
    id: 'm11-l5',
    title: 'The Perfect Pull Up - Do it right!',
    duration: '09:12',
    thumbnail: 'https://img.youtube.com/vi/eGo4IYlbE5g/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/eGo4IYlbE5g',
    status: 'not_started',
  },
  {
    id: 'm11-l6',
    title: 'Mergulho no Banco (Bench Dip)',
    duration: '03:45',
    thumbnail: 'https://img.youtube.com/vi/dZTn_ZlDrEQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/dZTn_ZlDrEQ',
    status: 'not_started',
  },
  {
    id: 'm11-l7',
    title: 'How To Jump Squat | Nuffield Health',
    duration: '02:30',
    thumbnail: 'https://img.youtube.com/vi/QQWsscOgGkU/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/QQWsscOgGkU',
    status: 'not_started',
  },
  {
    id: 'm11-l8',
    title: 'Tutorial de L-Sit em 4 minutos | SEM EQUIPAMENTOS',
    duration: '04:20',
    thumbnail: 'https://img.youtube.com/vi/ZB0zvvMtpZk/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/ZB0zvvMtpZk',
    status: 'not_started',
  },
  {
    id: 'm11-l9',
    title: 'Como Fazer Flexão Explosiva na Calistenia',
    duration: '07:45',
    thumbnail: 'https://img.youtube.com/vi/xGB5n0zUuNY/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/xGB5n0zUuNY',
    status: 'not_started',
  },
  {
    id: 'm11-l10',
    title: 'FAÇA ISSO E APRENDA O BAR MUSCLE UP!',
    duration: '11:30',
    thumbnail: 'https://img.youtube.com/vi/VrmOoDyeWqg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/VrmOoDyeWqg',
    status: 'not_started',
  },
  {
    id: 'm11-l11',
    title: 'Front Lever Progression — 5 Best SECRET Tips | How to Front Lever',
    duration: '12:15',
    thumbnail: 'https://img.youtube.com/vi/Bx_gP4yGp4k/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/Bx_gP4yGp4k',
    status: 'not_started',
  },
  {
    id: 'm11-l12',
    title: 'A Técnica para fazer o BACK LEVER, Ridiculamente FÁCIL!',
    duration: '09:50',
    thumbnail: 'https://img.youtube.com/vi/c4tXVq7AnWc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/c4tXVq7AnWc',
    status: 'not_started',
  },
  {
    id: 'm11-l13',
    title: 'COMO SUBIR NA HANDSTAND NA FORÇA!',
    duration: '10:10',
    thumbnail: 'https://img.youtube.com/vi/DCZth6caoPo/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/DCZth6caoPo',
    status: 'not_started',
  },
  {
    id: 'm11-l14',
    title: 'HUMAN FLAG TUTORIAL | How to Master the Human Flag (Side Lever)',
    duration: '13:40',
    thumbnail: 'https://img.youtube.com/vi/v73VULYZWCI/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/v73VULYZWCI',
    status: 'not_started',
  }
];

const MODULE_EXTRA_LESSONS: Lesson[] = [
  {
    id: 'm12-l1',
    title: '15 MIN CARDIO HIIT para perder barriga rápido, sem equipamentos e em casa',
    duration: '15:20',
    thumbnail: 'https://img.youtube.com/vi/ImvFAvSqaLc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/ImvFAvSqaLc',
    status: 'not_started',
  },
  {
    id: 'm12-l2',
    title: '25 Minutos em Casa e Adeus Barriga – Exercícios Perfeitos para Iniciantes ou intermediários',
    duration: '25:40',
    thumbnail: 'https://img.youtube.com/vi/zndK_ge-FQo/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/zndK_ge-FQo',
    status: 'not_started',
  },
  {
    id: 'm12-l3',
    title: '20 MIN TREINO DE PERNAS E GLÚTEOS INTENSO sem equipamentos e sem repetições',
    duration: '20:15',
    thumbnail: 'https://img.youtube.com/vi/m8ODR8iHZgQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/m8ODR8iHZgQ',
    status: 'not_started',
  },
  {
    id: 'm12-l4',
    title: '38 MIN treino com HALTERES de corpo inteiro para fazer em casa e ganhar músculos',
    duration: '38:10',
    thumbnail: 'https://img.youtube.com/vi/h7nmWyQO89A/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/h7nmWyQO89A',
    status: 'not_started',
  },
  {
    id: 'm12-l5',
    title: 'Treino de Bíceps e tríceps com pesos para braços + fortes e definidos',
    duration: '18:50',
    thumbnail: 'https://img.youtube.com/vi/3gOx_R_o-sc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/3gOx_R_o-sc',
    status: 'not_started',
  },
  {
    id: 'm12-l6',
    title: 'Treino Funcional - FULL BODY (30min) intervalado com halteres',
    duration: '30:25',
    thumbnail: 'https://img.youtube.com/vi/aergCKV8Evk/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/aergCKV8Evk',
    status: 'not_started',
  }
];

export const MODULES: Module[] = [
  {
    id: 'm1',
    title: 'PLANO DE AQUECIMENTO E ALONGAMENTO',
    lessonCount: 4,
    icon: <div className="flex space-x-2"><Activity size={48} /><Layout size={48} /></div>,
    lessons: MODULE_1_LESSONS
  },
  {
    id: 'm2',
    title: 'SEMANA 1 - BASE SÓLIDA PARA FORÇA E TÉCNICA',
    lessonCount: 7,
    icon: <Dumbbell size={48} />,
    lessons: MODULE_2_LESSONS
  },
  {
    id: 'm3',
    title: 'SEMANA 2 - PROGRESSO VISÍVEL E AUMENTO DE INTENSIDADE',
    lessonCount: 8,
    icon: <div className="flex flex-col items-center"><TrendingUp size={48} /><Layout size={24} /></div>,
    lessons: MODULE_3_LESSONS
  },
  {
    id: 'm4',
    title: 'SEMANA 3 - TREINOS INTENSIVOS PARA FORÇA E TÉCNICA',
    lessonCount: 9,
    icon: <Zap size={48} />,
    lessons: MODULE_4_LESSONS
  },
  {
    id: 'm5',
    title: 'SEMANA 4 - MÁXIMO RENDIMENTO E RESISTÊNCIA',
    lessonCount: 9,
    icon: <Timer size={48} />,
    lessons: MODULE_5_LESSONS
  },
  {
    id: 'm6',
    title: 'PROTOCOLO DEFINIÇÃO EXTREMA 14 DIAS',
    lessonCount: 0,
    icon: <Flame size={48} />,
    lessons: [],
    pdfUrl: 'https://drive.google.com/file/d/10z4_UVVF5b9BlghAKhnl54rYAXNah8Un/view?pli=1',
    description: `📋 MATERIAL COMPLEMENTAR\n\nBaixe o guia completo em PDF com todo o protocolo detalhado, planilhas de acompanhamento e estratégias nutricionais para maximizar sua definição nos próximos 14 dias.\n\nEste material é seu para consultar offline sempre que precisar.`
  },
  {
    id: 'm7',
    title: 'GUIA COMPLETO DE NUTRIÇÃO PARA GANHO MUSCULAR',
    lessonCount: 0,
    icon: <Apple size={48} />,
    lessons: [],
    pdfUrl: 'https://drive.google.com/file/d/17I6q7TJ_3Ald4LVyZOobFyjkJVtZvSdI/view',
    externalLinkUrl: 'https://www.hipertrofia.org/blog/2019/04/29/calculadora-de-macros/',
    externalLinkLabel: '🔢 Abrir Calculadora de Macros',
    description: `📚 NUTRIÇÃO PARA GANHO MUSCULAR\n\nAprenda a alimentar seu corpo corretamente para construir músculo e acelerar sua transformação.\n\n📄 GUIA COMPLETO EM PDF:\n40+ receitas fit, calculadora de macros, guia de suplementação e estratégias de nutrição pré e pós-treino.\n\n🔢 CALCULADORA DE MACROS:\nDescubra suas necessidades calóricas exatas e a quantidade ideal de proteínas, carboidratos e gorduras para seu objetivo.`
  },
  {
    id: 'm8',
    title: 'MENTALIDADE IMPARÁVEL - ÁUDIO TRAINING',
    lessonCount: 7,
    icon: <Brain size={48} />,
    lessons: MODULE_8_LESSONS
  },
  {
    id: 'm9',
    title: 'TREINOS EXPRESS 7 MINUTOS',
    lessonCount: 0,
    icon: <Timer size={48} />,
    lessons: [],
    pdfUrl: 'https://drive.google.com/file/d/11UCz5wgA6kjfw6ITurTkYE7Gtjn7lRLf/view',
    description: `⏱️ 7 MINUTOS QUE FAZEM DIFERENÇA\n\n30 treinos rápidos e intensos para dias sem tempo. Cada rotina é completamente guiada e pode ser feita em qualquer lugar.\n\n📄 GUIA EM PDF:\nBaixe todos os 30 treinos com instruções detalhadas, variações de intensidade e orientações de quando usar cada rotina.\n\nApenas 7 minutos. Sem equipamento. Sem desculpas.`
  },
  {
    id: 'm10',
    title: 'GUIA FOTOGRÁFICO DE PROGRESSO',
    lessonCount: 0,
    icon: <Camera size={48} />,
    lessons: [],
    pdfUrl: 'https://drive.google.com/file/d/1pBXY1oXh07LDOvLnWfQScktxvGSTjz0u/view?usp=sharing',
    description: `📷 REGISTRE CADA ETAPA DA SUA TRANSFORMAÇÃO\n\nFotos de progresso são essenciais para ver sua evolução real. O espelho mente, mas a câmera não.\n\n📄 GUIA COMPLETO EM PDF:\nAprenda a tirar fotos profissionais: iluminação ideal, ângulos corretos, frequência, organização e como medir seu progresso com precisão.\n\nInclui planilhas editáveis e checklists para facilitar todo o processo.\n\nTire suas fotos iniciais HOJE e prepare-se para se surpreender com os resultados em 28 dias.`
  },
  {
    id: 'm11',
    title: 'MANUAL GIFS',
    lessonCount: 14,
    icon: <Book size={48} />,
    lessons: MODULE_11_LESSONS
  },
  {
    id: 'm12',
    title: 'TREINOS FUNCIONAIS EXTRAS PARA DIAS ALTERNATIVOS',
    lessonCount: 6,
    icon: <Activity size={48} />,
    lessons: MODULE_EXTRA_LESSONS
  }
];