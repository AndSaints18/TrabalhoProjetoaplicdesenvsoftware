import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { User, Mail, Calendar, Scale, Ruler } from "lucide-react";
import { toast } from "sonner";

const Perfil = () => {
  const [profile, setProfile] = useState({
    name: "João Silva",
    email: "joao.silva@email.com",
    age: "28",
    weight: "75",
    height: "178",
  });

  const [goals, setGoals] = useState({
    calories: "2400",
    carbs: "300",
    proteins: "120",
    fats: "80",
  });

  const handleSaveProfile = () => {
    toast.success("Alterações salvas com sucesso!");
  };

  const handleUpdateGoals = () => {
    toast.success("Metas atualizadas com sucesso!");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-foreground">Perfil</h1>

      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-4 mb-8">
          <Avatar className="h-20 w-20 bg-primary/20">
            <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
              <User className="h-10 w-10" />
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
            <p className="text-muted-foreground">{profile.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="name" className="flex items-center gap-2 mb-2">
              <User className="h-4 w-4" />
              Nome
            </Label>
            <Input
              id="name"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="bg-background border-border"
            />
          </div>

          <div>
            <Label htmlFor="email" className="flex items-center gap-2 mb-2">
              <Mail className="h-4 w-4" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="bg-background border-border"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="age" className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4" />
                Idade
              </Label>
              <Input
                id="age"
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                className="bg-background border-border"
              />
            </div>

            <div>
              <Label htmlFor="weight" className="flex items-center gap-2 mb-2">
                <Scale className="h-4 w-4" />
                Peso (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                value={profile.weight}
                onChange={(e) => setProfile({ ...profile, weight: e.target.value })}
                className="bg-background border-border"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="height" className="flex items-center gap-2 mb-2">
              <Ruler className="h-4 w-4" />
              Altura (cm)
            </Label>
            <Input
              id="height"
              type="number"
              value={profile.height}
              onChange={(e) => setProfile({ ...profile, height: e.target.value })}
              className="bg-background border-border"
            />
          </div>

          <Button onClick={handleSaveProfile} className="w-full" size="lg">
            Salvar alterações
          </Button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">Metas diárias</h2>

        <div className="space-y-4">
          <div>
            <Label htmlFor="calorieGoal" className="mb-2 text-primary">
              Meta de calorias (kcal)
            </Label>
            <Input
              id="calorieGoal"
              type="number"
              value={goals.calories}
              onChange={(e) => setGoals({ ...goals, calories: e.target.value })}
              className="bg-background border-border"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="carbsGoal" className="mb-2">
                Carboidratos (g)
              </Label>
              <Input
                id="carbsGoal"
                type="number"
                value={goals.carbs}
                onChange={(e) => setGoals({ ...goals, carbs: e.target.value })}
                className="bg-background border-border"
              />
            </div>

            <div>
              <Label htmlFor="proteinsGoal" className="mb-2">
                Proteínas (g)
              </Label>
              <Input
                id="proteinsGoal"
                type="number"
                value={goals.proteins}
                onChange={(e) => setGoals({ ...goals, proteins: e.target.value })}
                className="bg-background border-border"
              />
            </div>

            <div>
              <Label htmlFor="fatsGoal" className="mb-2">
                Gorduras (g)
              </Label>
              <Input
                id="fatsGoal"
                type="number"
                value={goals.fats}
                onChange={(e) => setGoals({ ...goals, fats: e.target.value })}
                className="bg-background border-border"
              />
            </div>
          </div>

          <Button
            onClick={handleUpdateGoals}
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            size="lg"
          >
            Atualizar metas
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
