"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useState } from "react"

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
import { api } from "@/services/api"
import { handleApiError } from "@/services/api"

const formSchema = z.object({
  name: z.string().min(1, { message: "Folder name is required" }),
})

type FormSchema = z.infer<typeof formSchema>

interface NewFolderFormProps {
  onClose: () => void;
  onFolderCreated: () => void;
}

export function NewFolderForm({ onClose, onFolderCreated }: NewFolderFormProps) {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  })

  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: FormSchema) => {
    setError(null);
    try {
      await api.post("/folders", { name: data.name });
      onFolderCreated();
      onClose();
    } catch (err) {
      setError(handleApiError(err));
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {error && <p className="text-red-500">{error}</p>}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Folder Name</FormLabel>
              <FormControl>
                <Input placeholder="My new folder" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={form.formState.isSubmitting}>Create</Button>
        </div>
      </form>
    </Form>
  )
}
