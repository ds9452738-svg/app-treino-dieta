'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Brain, CheckCircle, XCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

const quizQuestions = [
  {
    id: 1,
    question: "Qual é a principal fonte de energia para o corpo humano?",
    options: [
      "Proteínas",
      "Gorduras",
      "Carboidratos",
      "Vitaminas"
    ],
    correctAnswer: 2,
    explanation: "Os carboidratos são a principal fonte de energia para o corpo, especialmente para atividades físicas intensas."
  },
  {
    id: 2,
    question: "Quantas calorias aproximadamente tem 1 grama de proteína?",
    options: [
      "4 calorias",
      "7 calorias",
      "9 calorias",
      "2 calorias"
    ],
    correctAnswer: 0,
    explanation: "1 grama de proteína fornece aproximadamente 4 calorias."
  },
  {
    id: 3,
    question: "Qual nutriente é essencial para a construção e reparo dos tecidos musculares?",
    options: [
      "Carboidratos",
      "Gorduras",
      "Proteínas",
      "Fibras"
    ],
    correctAnswer: 2,
    explanation: "As proteínas são essenciais para a construção e reparo dos tecidos musculares."
  },
  {
    id: 4,
    question: "Qual é a gordura considerada 'boa' para a saúde cardiovascular?",
    options: [
      "Gordura saturada",
      "Gordura trans",
      "Gordura monoinsaturada",
      "Gordura hidrogenada"
    ],
    correctAnswer: 2,
    explanation: "As gorduras monoinsaturadas, encontradas em azeite de oliva e abacate, são consideradas boas para a saúde cardiovascular."
  },
  {
    id: 5,
    question: "Qual vitamina é conhecida como vitamina do sol?",
    options: [
      "Vitamina A",
      "Vitamina C",
      "Vitamina D",
      "Vitamina E"
    ],
    correctAnswer: 2,
    explanation: "A vitamina D é conhecida como vitamina do sol porque o corpo a produz quando exposto à luz solar."
  },
  {
    id: 6,
    question: "Qual é a função principal da fibra alimentar?",
    options: [
      "Fornecer energia",
      "Ajudar na digestão",
      "Construir músculos",
      "Produzir hormônios"
    ],
    correctAnswer: 1,
    explanation: "A fibra alimentar ajuda na digestão, previne constipação e ajuda a controlar o nível de açúcar no sangue."
  },
  {
    id: 7,
    question: "Quantos copos de água (cerca de 200ml) um adulto deve beber por dia?",
    options: [
      "4-6 copos",
      "8-10 copos",
      "12-15 copos",
      "2-3 copos"
    ],
    correctAnswer: 1,
    explanation: "Um adulto deve beber cerca de 8-10 copos de água por dia, mas isso pode variar dependendo da atividade física e clima."
  },
  {
    id: 8,
    question: "Qual alimento é uma boa fonte de ômega-3?",
    options: [
      "Carne vermelha",
      "Peixe",
      "Leite integral",
      "Arroz branco"
    ],
    correctAnswer: 1,
    explanation: "O peixe, especialmente salmão, sardinha e atum, é uma excelente fonte de ômega-3."
  },
  {
    id: 9,
    question: "Qual é o índice glicêmico do mel?",
    options: [
      "Baixo",
      "Médio",
      "Alto",
      "Zero"
    ],
    correctAnswer: 2,
    explanation: "O mel tem um índice glicêmico alto, o que significa que eleva rapidamente o nível de açúcar no sangue."
  },
  {
    id: 10,
    question: "Qual nutriente é importante para a saúde dos ossos?",
    options: [
      "Ferro",
      "Cálcio",
      "Zinco",
      "Magnésio"
    ],
    correctAnswer: 1,
    explanation: "O cálcio é essencial para a saúde dos ossos e dentes."
  }
];

export default function QuizComponent() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = async () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
      setQuizCompleted(true);

      // Save to database
      try {
        const { error } = await supabase
          .from('quiz_results')
          .insert({
            user_id: 'anonymous', // In a real app, get from auth
            score: score + (selectedAnswer === quizQuestions[currentQuestion].correctAnswer ? 1 : 0),
            total_questions: quizQuestions.length,
            answers: newAnswers,
          });

        if (error) throw error;
        toast.success('Resultado do quiz salvo!');
      } catch (error) {
        console.error('Erro ao salvar resultado:', error);
        toast.error('Erro ao salvar resultado');
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  if (showResult) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Resultado do Quiz
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{percentage}%</div>
            <p className="text-lg">
              Você acertou {score} de {quizQuestions.length} perguntas
            </p>
          </div>

          <div className="space-y-2">
            {quizQuestions.map((question, index) => (
              <div key={question.id} className="flex items-center gap-2 p-2 rounded">
                {answers[index] === question.correctAnswer ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
                <span className="text-sm">
                  Questão {index + 1}: {answers[index] === question.correctAnswer ? 'Correta' : 'Incorreta'}
                </span>
              </div>
            ))}
          </div>

          <Button onClick={resetQuiz} className="w-full">
            Fazer Quiz Novamente
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5" />
          Quiz Nutricional
        </CardTitle>
        <CardDescription>
          Teste seus conhecimentos sobre nutrição e alimentação saudável
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Questão {currentQuestion + 1} de {quizQuestions.length}</span>
            <span>{Math.round(progress)}% concluído</span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">
            {quizQuestions[currentQuestion].question}
          </h3>

          <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => handleAnswerSelect(parseInt(value))}>
            {quizQuestions[currentQuestion].options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className="w-full"
        >
          {currentQuestion < quizQuestions.length - 1 ? 'Próxima' : 'Finalizar Quiz'}
        </Button>
      </CardContent>
    </Card>
  );
}