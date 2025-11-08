'use client';

import { useEffect, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { FormState, submitContactForm } from '@/app/actions';
import { portfolioData } from '@/lib/data';

import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Form, FormControl, FormField, FormItem, FormMessage } from './ui/form';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Sending...' : 'Send Message'}
    </Button>
  );
}

export function ContactSection() {
  const { title, description, socials } = portfolioData.contact;
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const initialState: FormState = { message: '', success: false };
  const [state, formAction] = useActionState(submitContactForm, initialState);
  
  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? 'Success!' : 'Error',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
      if (state.success) {
        form.reset();
        formRef.current?.reset();
      }
    }
  }, [state, toast, form]);


  return (
    <section id="contact" className="w-full bg-card">
      <div className="container mx-auto grid gap-12 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{title}</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">{description}</p>
          <div className="mt-8 flex space-x-4">
            {socials.map((social) => (
              <Button asChild key={social.name} variant="outline" size="icon">
                <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                  <social.icon className="h-5 w-5" />
                </a>
              </Button>
            ))}
          </div>
        </div>
        
        <Form {...form}>
            <form ref={formRef} action={formAction} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="name">Name</Label>
                    <FormControl>
                      <Input id="name" placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage>{state.errors?.name}</FormMessage>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="email">Email</Label>
                    <FormControl>
                      <Input id="email" type="email" placeholder="your.email@example.com" {...field} />
                    </FormControl>
                     <FormMessage>{state.errors?.email}</FormMessage>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="message">Message</Label>
                    <FormControl>
                      <Textarea id="message" placeholder="Your message..." {...field} rows={5} />
                    </FormControl>
                    <FormMessage>{state.errors?.message}</FormMessage>
                  </FormItem>
                )}
              />
              <SubmitButton />
            </form>
        </Form>
      </div>
    </section>
  );
}
