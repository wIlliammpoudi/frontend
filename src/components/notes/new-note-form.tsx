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
import { useAppStore } from "@/stores/appStore"
import { handleApiError } from "@/services/api"
import { useNavigate } from "react-router"

const formSchema = z.object({
  title: z.string().min(1, { message: "Note title is required" }),
})

type FormSchema = z.infer<typeof formSchema>

interface NewNoteFormProps {
  folderId?: string;
  onClose: () => void;
  onNoteCreated: () => void;
}

export function NewNoteForm({ folderId, onClose, onNoteCreated }: NewNoteFormProps) {
  const { createNote } = useAppStore();
  const navigate = useNavigate();
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
    },
  })

  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: FormSchema) => {
    setError(null);
    try {
      const note = await createNote({
        title: data.title, 
        folder_id: folderId ? parseInt(folderId) : undefined 
      });
      onNoteCreated();
      onClose();
      navigate(`/app/notes/${note.id}`);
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
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Note Title</FormLabel>
              <FormControl>
                <Input placeholder="My new note" {...field} />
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
