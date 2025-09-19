'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "../ui/password-input"

import { cn } from "@/lib/utils"
import { CheckCircle, Mail } from "lucide-react"
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google"
import { useAuthStore } from "@/stores/authStore"

const formSchema = z.object({
  email: z.string().email({message: 'Please enter a valid email address'}).trim(),
  password: z.string().min(1, { message: "Password is required" }),
})

type FormSchema = z.infer<typeof formSchema>

export function LoginForm() {
 const form = useForm<FormSchema>({
   resolver: zodResolver(formSchema),
   defaultValues: {
    email: '',
    password: '',
   }
 })
 const { login, googleLogin, error: authError, clearError } = useAuthStore();
 const navigate = useNavigate();

 const onSubmit = async (data: FormSchema) => {
  clearError();
   try {
    await login(data);
    navigate('/app');
   } catch (err) {
    // L'erreur est gérée et affichée depuis le authStore
   }
 }

  const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
    clearError();
     try {
      await googleLogin(credentialResponse);
      navigate('/app');
     } catch (err) {
      // L'erreur est gérée et affichée depuis le authStore
     }
   };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {authError && <p className="text-red-500">{authError}</p>}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <div className={cn(
                        "file:text-foreground items-center justify-center placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                       "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",)}>
                          <Mail className=" left-3 top-1/2 text-gray-400 w-5 h-5 flex text-center justify-center" />
                      <Input className={cn(
                        "file:text-foreground placeholder:text-muted-foreground selection:bg-transparent selection:text-primary-foreground dark:bg-transparent border-none flex w-full min-w-0 rounded-md bg-transparent px-3 py-1 text-base shadow-none transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                        "focus-visible:border-0 focus-visible:ring-0",
                        "aria-invalid:ring-0 dark:aria-invalid:ring-0 aria-invalid:border-none",
                        )} placeholder="shadcn@example.com" {...field} />
                </div>
              </FormControl>
              {form.formState.errors['email'] && (
                <FormMessage>{form.formState.errors['email'].message}</FormMessage>
              )}
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <PasswordInput {...field} />
              </FormControl>
              {form.formState.errors['password'] && (
                <FormMessage>{form.formState.errors['password'].message}</FormMessage>
              )}
              
            </FormItem>
          )}
        />
        
          <GoogleLogin
            theme="filled_black"
            text="continue_with"
            type="standard"
            
            onSuccess={handleGoogleLoginSuccess}
            onError={() => {
              console.log('Login Failed');
              alert("La connexion Google a échoué.");
            }}
          />
        <Button type="submit"
         size="lg"
          disabled={form.formState.isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
            <CheckCircle className="w-5 h-5" />
          Connexion
        </Button>
      </form>
    </Form>
  )
}