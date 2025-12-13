"use client";

import { useState } from "react";
import { Dumbbell, Apple, TrendingUp, Calendar, Clock, Flame, Target, Award, ChevronRight, Play, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function FitnessApp() {
  const [activeDay, setActiveDay] = useState("segunda");
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);

  const toggleExercise = (id: string) => {
    setCompletedExercises(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const workoutPlan = {
    segunda: [
      { id: "1", name: "Supino Reto", sets: "4x12", muscle: "Peito", calories: 85 },
      { id: "2", name: "Supino Inclinado", sets: "3x12", muscle: "Peito", calories: 75 },
      { id: "3", name: "Crucifixo", sets: "3x15", muscle: "Peito", calories: 60 },
      { id: "4", name: "Tríceps Testa", sets: "4x12", muscle: "Tríceps", calories: 55 },
      { id: "5", name: "Tríceps Corda", sets: "3x15", muscle: "Tríceps", calories: 50 },
    ],
    terca: [
      { id: "6", name: "Agachamento Livre", sets: "4x12", muscle: "Pernas", calories: 120 },
      { id: "7", name: "Leg Press", sets: "4x15", muscle: "Pernas", calories: 110 },
      { id: "8", name: "Cadeira Extensora", sets: "3x15", muscle: "Quadríceps", calories: 70 },
      { id: "9", name: "Cadeira Flexora", sets: "3x15", muscle: "Posterior", calories: 65 },
      { id: "10", name: "Panturrilha", sets: "4x20", muscle: "Panturrilha", calories: 45 },
    ],
    quarta: [
      { id: "11", name: "Barra Fixa", sets: "4x10", muscle: "Costas", calories: 90 },
      { id: "12", name: "Remada Curvada", sets: "4x12", muscle: "Costas", calories: 85 },
      { id: "13", name: "Puxada Frontal", sets: "3x12", muscle: "Costas", calories: 75 },
      { id: "14", name: "Rosca Direta", sets: "4x12", muscle: "Bíceps", calories: 55 },
      { id: "15", name: "Rosca Martelo", sets: "3x15", muscle: "Bíceps", calories: 50 },
    ],
    quinta: [
      { id: "16", name: "Desenvolvimento", sets: "4x12", muscle: "Ombros", calories: 80 },
      { id: "17", name: "Elevação Lateral", sets: "4x15", muscle: "Ombros", calories: 60 },
      { id: "18", name: "Elevação Frontal", sets: "3x15", muscle: "Ombros", calories: 55 },
      { id: "19", name: "Encolhimento", sets: "4x15", muscle: "Trapézio", calories: 50 },
      { id: "20", name: "Abdominal", sets: "4x20", muscle: "Core", calories: 40 },
    ],
    sexta: [
      { id: "21", name: "Stiff", sets: "4x12", muscle: "Posterior", calories: 95 },
      { id: "22", name: "Avanço", sets: "3x12", muscle: "Pernas", calories: 85 },
      { id: "23", name: "Cadeira Abdutora", sets: "3x15", muscle: "Glúteos", calories: 60 },
      { id: "24", name: "Cadeira Adutora", sets: "3x15", muscle: "Interno", calories: 55 },
      { id: "25", name: "Prancha", sets: "3x60s", muscle: "Core", calories: 35 },
    ],
  };

  const mealPlan = [
    {
      meal: "Café da Manhã",
      time: "07:00",
      foods: [
        { name: "Ovos mexidos (3 unidades)", calories: 210, protein: 18, carbs: 2, fat: 15 },
        { name: "Pão integral (2 fatias)", calories: 140, protein: 6, carbs: 26, fat: 2 },
        { name: "Abacate (1/2 unidade)", calories: 120, protein: 1, carbs: 6, fat: 11 },
        { name: "Café com leite", calories: 80, protein: 4, carbs: 6, fat: 4 },
      ],
    },
    {
      meal: "Lanche da Manhã",
      time: "10:00",
      foods: [
        { name: "Whey Protein (30g)", calories: 120, protein: 24, carbs: 3, fat: 1 },
        { name: "Banana", calories: 105, protein: 1, carbs: 27, fat: 0 },
        { name: "Pasta de amendoim (1 colher)", calories: 95, protein: 4, carbs: 3, fat: 8 },
      ],
    },
    {
      meal: "Almoço",
      time: "13:00",
      foods: [
        { name: "Frango grelhado (200g)", calories: 330, protein: 62, carbs: 0, fat: 7 },
        { name: "Arroz integral (150g)", calories: 180, protein: 4, carbs: 38, fat: 1 },
        { name: "Brócolis (100g)", calories: 35, protein: 3, carbs: 7, fat: 0 },
        { name: "Salada verde", calories: 25, protein: 1, carbs: 5, fat: 0 },
      ],
    },
    {
      meal: "Lanche da Tarde",
      time: "16:00",
      foods: [
        { name: "Iogurte grego (200g)", calories: 130, protein: 20, carbs: 9, fat: 0 },
        { name: "Granola (30g)", calories: 130, protein: 3, carbs: 20, fat: 4 },
        { name: "Morango (100g)", calories: 32, protein: 1, carbs: 8, fat: 0 },
      ],
    },
    {
      meal: "Jantar",
      time: "19:30",
      foods: [
        { name: "Salmão grelhado (180g)", calories: 360, protein: 40, carbs: 0, fat: 22 },
        { name: "Batata doce (150g)", calories: 130, protein: 2, carbs: 30, fat: 0 },
        { name: "Aspargos (100g)", calories: 20, protein: 2, carbs: 4, fat: 0 },
      ],
    },
    {
      meal: "Ceia",
      time: "22:00",
      foods: [
        { name: "Queijo cottage (100g)", calories: 98, protein: 11, carbs: 3, fat: 4 },
        { name: "Castanhas (30g)", calories: 180, protein: 5, carbs: 6, fat: 16 },
      ],
    },
  ];

  const totalDailyNutrition = mealPlan.reduce(
    (acc, meal) => {
      meal.foods.forEach(food => {
        acc.calories += food.calories;
        acc.protein += food.protein;
        acc.carbs += food.carbs;
        acc.fat += food.fat;
      });
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const currentWorkout = workoutPlan[activeDay as keyof typeof workoutPlan];
  const completedToday = currentWorkout.filter(ex => completedExercises.includes(ex.id)).length;
  const progressPercent = (completedToday / currentWorkout.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-2 rounded-xl">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">FitPro</h1>
                <p className="text-sm text-slate-400">Seu treino, sua evolução</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0">
              <Award className="w-4 h-4 mr-2" />
              Nível 12
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-orange-500/10 to-pink-600/10 border-orange-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Calorias Hoje</p>
                  <p className="text-3xl font-bold text-white">{totalDailyNutrition.calories}</p>
                  <p className="text-xs text-orange-400 mt-1">Meta: 2800 kcal</p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-3 rounded-xl">
                  <Flame className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border-cyan-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Treinos/Semana</p>
                  <p className="text-3xl font-bold text-white">5/5</p>
                  <p className="text-xs text-cyan-400 mt-1">Sequência: 12 dias</p>
                </div>
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-xl">
                  <Target className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500/10 to-teal-600/10 border-emerald-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Proteína Hoje</p>
                  <p className="text-3xl font-bold text-white">{totalDailyNutrition.protein}g</p>
                  <p className="text-xs text-emerald-400 mt-1">Meta: 180g</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl">
                  <Apple className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border-purple-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Progresso</p>
                  <p className="text-3xl font-bold text-white">{Math.round(progressPercent)}%</p>
                  <p className="text-xs text-purple-400 mt-1">Treino de hoje</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="treinos" className="space-y-6">
          <TabsList className="bg-slate-900 border border-slate-800 p-1">
            <TabsTrigger value="treinos" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-pink-600 data-[state=active]:text-white">
              <Dumbbell className="w-4 h-4 mr-2" />
              Treinos
            </TabsTrigger>
            <TabsTrigger value="dieta" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white">
              <Apple className="w-4 h-4 mr-2" />
              Dieta
            </TabsTrigger>
            <TabsTrigger value="progresso" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              Progresso
            </TabsTrigger>
          </TabsList>

          {/* Treinos Tab */}
          <TabsContent value="treinos" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-white">Plano de Treino Semanal</CardTitle>
                    <CardDescription className="text-slate-400">Selecione o dia para ver os exercícios</CardDescription>
                  </div>
                  <Badge className="bg-gradient-to-r from-orange-500 to-pink-600 text-white border-0">
                    <Calendar className="w-3 h-3 mr-1" />
                    Semana 4
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Day Selector */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {Object.keys(workoutPlan).map((day) => (
                    <Button
                      key={day}
                      onClick={() => setActiveDay(day)}
                      variant={activeDay === day ? "default" : "outline"}
                      className={
                        activeDay === day
                          ? "bg-gradient-to-r from-orange-500 to-pink-600 text-white border-0 hover:from-orange-600 hover:to-pink-700"
                          : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                      }
                    >
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </Button>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Progresso do Treino</span>
                    <span className="text-white font-semibold">{completedToday}/{currentWorkout.length} exercícios</span>
                  </div>
                  <Progress value={progressPercent} className="h-2 bg-slate-800" />
                </div>

                {/* Exercise List */}
                <div className="space-y-3">
                  {currentWorkout.map((exercise, index) => {
                    const isCompleted = completedExercises.includes(exercise.id);
                    return (
                      <div
                        key={exercise.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isCompleted
                            ? "bg-gradient-to-r from-emerald-500/10 to-teal-600/10 border-emerald-500/30"
                            : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => toggleExercise(exercise.id)}
                            className={`rounded-full ${
                              isCompleted
                                ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white"
                                : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                            }`}
                          >
                            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                          </Button>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className={`font-semibold ${isCompleted ? "text-emerald-400" : "text-white"}`}>
                                {index + 1}. {exercise.name}
                              </h4>
                              <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                                {exercise.muscle}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-slate-400">
                              <span className="flex items-center gap-1">
                                <Target className="w-3 h-3" />
                                {exercise.sets}
                              </span>
                              <span className="flex items-center gap-1">
                                <Flame className="w-3 h-3" />
                                {exercise.calories} kcal
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-600" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white border-0 h-12 text-base">
                  <Play className="w-5 h-5 mr-2" />
                  Iniciar Treino
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dieta Tab */}
          <TabsContent value="dieta" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Plano Alimentar</CardTitle>
                <CardDescription className="text-slate-400">Dieta balanceada para ganho de massa muscular</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Nutrition Summary */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-gradient-to-r from-emerald-500/10 to-teal-600/10 rounded-xl border border-emerald-500/20">
                  <div className="text-center">
                    <p className="text-sm text-slate-400 mb-1">Calorias</p>
                    <p className="text-2xl font-bold text-white">{totalDailyNutrition.calories}</p>
                    <p className="text-xs text-emerald-400">kcal</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-400 mb-1">Proteína</p>
                    <p className="text-2xl font-bold text-white">{totalDailyNutrition.protein}</p>
                    <p className="text-xs text-emerald-400">gramas</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-400 mb-1">Carboidratos</p>
                    <p className="text-2xl font-bold text-white">{totalDailyNutrition.carbs}</p>
                    <p className="text-xs text-emerald-400">gramas</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-400 mb-1">Gorduras</p>
                    <p className="text-2xl font-bold text-white">{totalDailyNutrition.fat}</p>
                    <p className="text-xs text-emerald-400">gramas</p>
                  </div>
                </div>

                {/* Meal Plan */}
                <div className="space-y-4">
                  {mealPlan.map((meal, index) => (
                    <div key={index} className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-white text-lg">{meal.meal}</h4>
                          <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" />
                            {meal.time}
                          </p>
                        </div>
                        <Badge className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
                          {meal.foods.reduce((sum, food) => sum + food.calories, 0)} kcal
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        {meal.foods.map((food, foodIndex) => (
                          <div key={foodIndex} className="flex items-center justify-between text-sm p-2 bg-slate-900/50 rounded-lg">
                            <span className="text-slate-300">{food.name}</span>
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span>{food.protein}g P</span>
                              <span>{food.carbs}g C</span>
                              <span>{food.fat}g G</span>
                              <span className="text-emerald-400 font-semibold">{food.calories} kcal</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Progresso Tab */}
          <TabsContent value="progresso" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Evolução de Peso</CardTitle>
                  <CardDescription className="text-slate-400">Últimos 30 dias</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-xl border border-cyan-500/20">
                      <div>
                        <p className="text-sm text-slate-400">Peso Atual</p>
                        <p className="text-3xl font-bold text-white">78.5 kg</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-400">Variação</p>
                        <p className="text-xl font-semibold text-emerald-400">+2.3 kg</p>
                      </div>
                    </div>
                    <div className="h-48 flex items-end justify-between gap-2">
                      {[72, 74, 73, 75, 76, 75, 77, 78, 78.5].map((weight, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                          <div
                            className="w-full bg-gradient-to-t from-cyan-500 to-blue-600 rounded-t-lg transition-all hover:opacity-80"
                            style={{ height: `${(weight / 80) * 100}%` }}
                          />
                          <span className="text-xs text-slate-500">{weight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Conquistas</CardTitle>
                  <CardDescription className="text-slate-400">Seus marcos de progresso</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { title: "Sequência de Fogo", desc: "12 dias consecutivos", icon: Flame, color: "from-orange-500 to-pink-600" },
                      { title: "Mestre da Dieta", desc: "30 dias seguindo o plano", icon: Apple, color: "from-emerald-500 to-teal-600" },
                      { title: "Força Total", desc: "100 treinos completados", icon: Dumbbell, color: "from-purple-500 to-pink-600" },
                      { title: "Meta Atingida", desc: "Objetivo de peso alcançado", icon: Target, color: "from-cyan-500 to-blue-600" },
                    ].map((achievement, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors">
                        <div className={`bg-gradient-to-br ${achievement.color} p-3 rounded-xl`}>
                          <achievement.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{achievement.title}</h4>
                          <p className="text-sm text-slate-400">{achievement.desc}</p>
                        </div>
                        <Award className="w-5 h-5 text-yellow-500" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-xl text-white">Histórico de Treinos</CardTitle>
                <CardDescription className="text-slate-400">Últimas sessões completadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { day: "Hoje", workout: "Peito e Tríceps", duration: "58 min", calories: 425 },
                    { day: "Ontem", workout: "Pernas", duration: "72 min", calories: 510 },
                    { day: "2 dias atrás", workout: "Costas e Bíceps", duration: "62 min", calories: 455 },
                    { day: "3 dias atrás", workout: "Ombros e Core", duration: "48 min", calories: 385 },
                  ].map((session, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                      <div className="flex items-center gap-4">
                        <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-3 rounded-xl">
                          <Dumbbell className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{session.workout}</h4>
                          <p className="text-sm text-slate-400">{session.day}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-white font-semibold">{session.duration}</p>
                        <p className="text-xs text-slate-400">{session.calories} kcal</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
