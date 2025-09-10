import { RegisterForm } from "@/components/auth/register-form";
import { Card } from "@/components/ui/card";
import { User } from "lucide-react";

export default function Register() {
  
    return (
    <Card className="flex flex-col gap-4 p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Register Page</h1>
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
          <User className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Creer un compte</h1>
        <p className="text-gray-600">Rejoignez-nous</p>
      </div>
      <RegisterForm />
      <div className="text-center">
        <p className="text-sm text-gray-600">Vous avez deja un compte? Se connecter</p>
      </div>
    </Card>
  );
}