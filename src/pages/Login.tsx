import { LoginForm } from "@/components/auth/login-form";
import { BackButton } from "@/components/ui/backbutton";
import { Card } from "@/components/ui/card";
import { User } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="relative">
        <div className="absolute top-4 left-4">
          <BackButton />
        </div>
        <Card className="flex flex-col gap-4 p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Se connecter
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Content de vous revoir!
            </p>
          </div>
          <LoginForm />
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Vous n'avez pas encore de compte?{' '}
              <Link to="/register" className="text-blue-600 hover:underline">
                Inscrivez-vous
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
