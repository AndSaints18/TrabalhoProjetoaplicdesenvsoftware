import { Plus } from "lucide-react";

interface MealCardProps {
  name: string;
  calories?: number;
  items?: number;
  onAddFood: () => void;
}

export const MealCard = ({ name, calories, items, onAddFood }: MealCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:border-primary/50 transition-colors">
      <div>
        <h3 className="font-semibold text-foreground mb-1">{name}</h3>
        {calories !== undefined && items !== undefined ? (
          <p className="text-sm text-muted-foreground">
            {calories} kcal · {items} alimentos
          </p>
        ) : (
          <p className="text-sm text-primary">Adicionar alimentos</p>
        )}
      </div>
      <button
        onClick={onAddFood}
        className="p-2 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
};
