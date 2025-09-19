'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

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
import { cn } from "@/lib/utils"
import { CheckCircle, Mail } from "lucide-react"
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google"
import { useAuthStore } from "@/stores/authStore"


const formSchema = z.object({
  email: z.string().email({message: 'Please enter a valid email address'}).trim(),
  firstName: z.string().min(3, { message: "First name must be at least 3 characters"}),
  lastName: z.string().min(3, { message: "Last name must be at least 3 characters"}),
  password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]/, {
    message: "Password must contain at least one uppercase letter, one lowercase letter, and one number",
  }),
  passwordConfirm: z.string().min(1, {message: 'Confirm password is required'})
}).refine((data) => data.password === data.passwordConfirm, {
    message: "Passwords do not match",
    path: ["passwordConfirm"],
});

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
 const { register, googleLogin, error: authError, clearError } = useAuthStore();
 const navigate = useNavigate();
 const [success, setSuccess] = useState<string | null>(null);

 const onSubmit = async (data: FormSchema) => {
  clearError();
  setSuccess(null);
   try {
    await register({
      email: data.email,
      password: data.password,
      firstName: data.firstName,
      lastName: data.lastName
    });
    setSuccess("Account created successfully! You will be redirected to the app.");
    setTimeout(() => {
      navigate('/app');
    }, 2000);
   } catch (err) {
    // L'erreur est gérée dans le store
   }
 }

  const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
    clearError();
    setSuccess(null);
    try {
      await googleLogin(credentialResponse);
      setSuccess("Google login successful! You will be redirected to the app.");
      setTimeout(() => {
        navigate('/app');
      }, 2000);
    } catch (err) {
      // The error is handled and stored in authStore.
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {authError && <p className="text-red-500">{authError}</p>}
        {success && <p className="text-green-500">{success}</p>}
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
        
        <GoogleLogin
            onSuccess={handleGoogleLoginSuccess}
            onError={() => {
              console.log('Login Failed');
              alert("La connexion Google a échoué.");
            }}
            theme="filled_black"
            type="standard"
            logo_alignment="center"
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