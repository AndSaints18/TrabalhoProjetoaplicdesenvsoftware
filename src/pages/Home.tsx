import { useState } from "react";
import { CircularProgress } from "@/components/CircularProgress";
import { MealCard } from "@/components/MealCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { toast } from "sonner";

const Home = () => {
  const [dailyData] = useState({
    remaining: 1468,
    consumed: 932,
    burned: 350,
    goal: 2400,
    macros: {
      carbs: { current: 65, goal: 300 },
      fats: { current: 28, goal: 80 },
      proteins: { current: 45, goal: 120 },
    },
    meals: [
      { name: "Café da Manhã", calories: 320, items: 2 },
      { name: "Almoço", calories: undefined, items: undefined },
      { name: "Jantar", calories: undefined, items: undefined },
      { name: "Lanches", calories: undefined, items: undefined },
    ],
  });

  const handleAddFood = (mealName: string) => {
    toast.success(`Adicionar alimento em ${mealName}`);
  };

  const handleQuickAdd = () => {
    toast.success("Abrir adição rápida de alimento");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <CircularProgress
            value={dailyData.remaining}
            max={dailyData.goal}
            size={200}
            strokeWidth={12}
            showLabel={false}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-foreground">{dailyData.remaining}</span>
            <span className="text-sm text-muted-foreground">kcal restantes</span>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Consumido</p>
            <p className="text-2xl font-bold text-foreground">{dailyData.consumed}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Queimado</p>
            <p className="text-2xl font-bold text-primary">{dailyData.burned}</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-1 w-8 bg-primary rounded"></div>
          <h2 className="text-xl font-bold text-foreground">Macronutrientes</h2>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <CircularProgress
            value={dailyData.macros.carbs.current}
            max={dailyData.macros.carbs.goal}
            size={120}
            strokeWidth={10}
            label="Carboidratos"
          />
          <CircularProgress
            value={dailyData.macros.fats.current}
            max={dailyData.macros.fats.goal}
            size={120}
            strokeWidth={10}
            label="Gorduras"
          />
          <CircularProgress
            value={dailyData.macros.proteins.current}
            max={dailyData.macros.proteins.goal}
            size={120}
            strokeWidth={10}
            label="Proteínas"
          />
        </div>
      </div>

      <div className="space-y-4">
        {dailyData.meals.map((meal) => (
          <MealCard
            key={meal.name}
            name={meal.name}
            calories={meal.calories}
            items={meal.items}
            onAddFood={() => handleAddFood(meal.name)}
          />
        ))}
      </div>

      <Button
        onClick={handleQuickAdd}
        className="w-full h-14 text-base font-semibold"
        size="lg"
      >
        <Plus className="h-5 w-5 mr-2" />
        Adicionar Alimento Rápido
      </Button>
    </div>
  );
};

export default Home;
