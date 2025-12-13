'use client';

import { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, Upload, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export default function CameraComponent() {
  const webcamRef = useRef<Webcam>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const capture = () => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setImageSrc(imageSrc);
      setIsCapturing(false);
    }
  };

  const analyzeImage = async () => {
    if (!imageSrc) return;

    setIsAnalyzing(true);
    try {
      // Convert base64 to blob
      const response = await fetch(imageSrc);
      const blob = await response.blob();

      // Upload to Supabase Storage
      const fileName = `meal-${Date.now()}.jpg`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('meals')
        .upload(fileName, blob);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('meals')
        .getPublicUrl(fileName);

      // Analyze with OpenAI Vision
      const openaiResponse = await fetch('/api/analyze-meal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: publicUrl,
        }),
      });

      if (!openaiResponse.ok) {
        throw new Error('Falha ao analisar imagem');
      }

      const result = await openaiResponse.json();
      setAnalysisResult(result);

      // Save to database
      const { error: dbError } = await supabase
        .from('user_meals')
        .insert({
          user_id: 'anonymous', // In a real app, get from auth
          image_url: publicUrl,
          estimated_calories: result.calories,
          description: result.description,
        });

      if (dbError) throw dbError;

      toast.success('Refeição analisada e salva com sucesso!');
    } catch (error) {
      console.error('Erro ao analisar imagem:', error);
      toast.error('Erro ao analisar a imagem. Tente novamente.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImageSrc(null);
    setAnalysisResult(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Análise de Refeição
        </CardTitle>
        <CardDescription>
          Tire uma foto da sua refeição para calcular as calorias automaticamente
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!imageSrc ? (
          <div className="space-y-4">
            <div className="relative">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="w-full rounded-lg"
                videoConstraints={{
                  width: 1280,
                  height: 720,
                  facingMode: "environment"
                }}
              />
              {isCapturing && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                  <Loader2 className="w-8 h-8 animate-spin text-white" />
                </div>
              )}
            </div>
            <Button onClick={capture} className="w-full">
              <Camera className="w-4 h-4 mr-2" />
              Tirar Foto
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <img src={imageSrc} alt="Captured meal" className="w-full rounded-lg" />
            {isAnalyzing ? (
              <div className="flex items-center justify-center p-4">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                Analisando imagem...
              </div>
            ) : analysisResult ? (
              <div className="space-y-2">
                <h3 className="font-semibold">Resultado da Análise:</h3>
                <p><strong>Calorias estimadas:</strong> {analysisResult.calories} kcal</p>
                <p><strong>Descrição:</strong> {analysisResult.description}</p>
                <Button onClick={reset} variant="outline">
                  Tirar Nova Foto
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Button onClick={analyzeImage} className="flex-1">
                  <Upload className="w-4 h-4 mr-2" />
                  Analisar Refeição
                </Button>
                <Button onClick={reset} variant="outline">
                  Cancelar
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}