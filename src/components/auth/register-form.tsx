"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "../ui/password-input"
import api from "@/api/axios"
import { cn } from "@/lib/utils"
import { CheckCircle, Mail } from "lucide-react"
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google"


const formSchema = z.object({
  email: z.email({message: 'Please enter a valid email address'}).trim(),
  firstName: z.string().min(3, { message: "First name must be at least 3 characters"}),
  lastName: z.string().min(3, { message: "Last name must be at least 3 characters"}),
  password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]/, {
    message: "Password must contain at least one uppercase letter, one lowercase letter, and one number",
  }),
  passwordConfirm: z.string().min(1, {message: 'Confirm password is required'})
})

type FormSchema = z.infer<typeof formSchema>

export function RegisterForm() {
 const form = useForm<FormSchema>({
   resolver: zodResolver(formSchema),
   defaultValues: {
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    passwordConfirm: ''
   }
 })

 const isPasswordMatched = (password: string, passwordConfirm: string) => {
  return password === passwordConfirm
 }

 const onSubmit = (data: FormSchema) => {
   if (!isPasswordMatched(data.password, data.passwordConfirm)) {
     form.setError("passwordConfirm", {
       type: "manual",
       message: "Passwords do not match",
     })
     return
   }
   // TODO: Fetch
   api.post('/auth/register', {
     email: data.email,
     password: data.password,
     first_name: data.firstName,
     last_name: data.lastName
   })
   console.log(data)
 }

  // NOUVELLE FONCTION POUR GÉRER LA CONNEXION GOOGLE
   const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
      if (!credentialResponse.credential) {
          return;
      }

      const idToken = credentialResponse.credential;

      try {
          const response = await api.post('/auth/google-login', { 
              idToken: idToken,
          });

          const { accessToken, user } = response;
          console.log("Réponse du backend après la connexion Google:", response);

          if (!accessToken) {
              console.error("Token d'authentification non reçu du backend.");
              return;
          }

          // Stocker le token de session de votre backend (JWT)
          localStorage.setItem('authToken', accessToken);
          localStorage.setItem('currentUser', JSON.stringify(user));

          // Rediriger l'utilisateur ou mettre à jour l'état de l'application
          
          // Par exemple, si vous avez un hook ou un contexte d'authentification:
          // authContext.login(token, user);

      } catch (error) {
          console.error("Erreur lors de l'authentification Google via le backend:", error);
          // Gérer l'erreur (afficher un message à l'utilisateur)
          alert("Échec de la connexion Google. Veuillez réessayer.");
      }
   };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex gap-2">
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>First Name</FormLabel>
              <FormControl>
                  <Input placeholder="John" {...field} />
              </FormControl>
              {form.formState.errors['firstName'] && (
                <FormMessage>{form.formState.errors['firstName'].message}</FormMessage>
              )}
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Last Name</FormLabel>
              <FormControl>
                <Input placeholder="Doe" {...field} />
              </FormControl>
              {form.formState.errors['lastName'] && (
                <FormMessage>{form.formState.errors['lastName'].message}</FormMessage>
              )}
            </FormItem>
          )}
        />
        </div>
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
              <FormDescription className="flex flex-col">
                <span>
                  Password must contain at least one uppercase letter, one lowercase letter, and one number
                </span>
                <span className="text-muted">Eg. Password123</span>
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="passwordConfirm"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <PasswordInput {...field} />
              </FormControl>
              {form.formState.errors['passwordConfirm'] && (
                <FormMessage>{form.formState.errors['passwordConfirm'].message}</FormMessage>
              )}
            </FormItem>
          )}
        />
        
        {/* MODIFICATION ICI: Utilisez la nouvelle fonction handleGoogleLoginSuccess */}
          <GoogleLogin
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
          Create account
        </Button>
      </form>
    </Form>
  )
}
