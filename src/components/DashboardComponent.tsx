'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Camera, Brain, TrendingUp } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Meal {
  id: number;
  image_url: string;
  estimated_calories: number;
  description: string;
  created_at: string;
}

interface QuizResult {
  id: number;
  score: number;
  total_questions: number;
  created_at: string;
}

export default function DashboardComponent() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch recent meals
      const { data: mealsData, error: mealsError } = await supabase
        .from('user_meals')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      if (mealsError) throw mealsError;
      setMeals(mealsData || []);

      // Fetch quiz results
      const { data: quizData, error: quizError } = await supabase
        .from('quiz_results')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      if (quizError) throw quizError;
      setQuizResults(quizData || []);
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalCaloriesToday = meals
    .filter(meal => new Date(meal.created_at).toDateString() === new Date().toDateString())
    .reduce((sum, meal) => sum + (meal.estimated_calories || 0), 0);

  const averageQuizScore = quizResults.length > 0
    ? Math.round((quizResults.reduce((sum, result) => sum + result.score, 0) / quizResults.length) * 10) / 10
    : 0;

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calorias Hoje</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCaloriesToday}</div>
            <p className="text-xs text-muted-foreground">
              calorias consumidas hoje
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Refeições Analisadas</CardTitle>
            <Camera className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{meals.length}</div>
            <p className="text-xs text-muted-foreground">
              total de análises
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pontuação Média Quiz</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageQuizScore}</div>
            <p className="text-xs text-muted-foreground">
              de {quizResults.length} quizzes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quizzes Realizados</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quizResults.length}</div>
            <p className="text-xs text-muted-foreground">
              total de tentativas
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Meals */}
      <Card>
        <CardHeader>
          <CardTitle>Refeições Recentes</CardTitle>
          <CardDescription>
            Suas últimas análises de refeições
          </CardDescription>
        </CardHeader>
        <CardContent>
          {meals.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              Nenhuma refeição analisada ainda. Use a câmera para começar!
            </p>
          ) : (
            <div className="space-y-4">
              {meals.map((meal) => (
                <div key={meal.id} className="flex items-center space-x-4">
                  <img
                    src={meal.image_url}
                    alt="Meal"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{meal.description}</p>
                    <p className="text-sm text-gray-500">
                      {meal.estimated_calories} calorias • {new Date(meal.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Quiz Results */}
      <Card>
        <CardHeader>
          <CardTitle>Resultados de Quiz Recentes</CardTitle>
          <CardDescription>
            Seus últimos desempenhos no quiz nutricional
          </CardDescription>
        </CardHeader>
        <CardContent>
          {quizResults.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              Nenhum quiz realizado ainda. Faça o quiz para testar seus conhecimentos!
            </p>
          ) : (
            <div className="space-y-4">
              {quizResults.map((result) => (
                <div key={result.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      Pontuação: {result.score}/{result.total_questions}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(result.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      {Math.round((result.score / result.total_questions) * 100)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}