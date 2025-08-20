'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lightbulb, Loader2, Paperclip, Send, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { suggestKeywordsAction } from './actions';

const uploadSchema = z.object({
  image: z.any().refine((files) => files?.length === 1, 'Image is required.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  speciesData: z.string().optional(),
  latitude: z.coerce.number().min(-90, 'Must be between -90 and 90').max(90, 'Must be between -90 and 90'),
  longitude: z.coerce.number().min(-180, 'Must be between -180 and 180').max(180, 'Must be between -180 and 180'),
  keywords: z.array(z.string()).optional(),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

export function UploadForm() {
  const [isPending, startTransition] = useTransition();
  const [suggestedKeywords, setSuggestedKeywords] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      description: '',
      speciesData: '',
      keywords: [],
    },
  });
  
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };
  
  const handleSuggestKeywords = () => {
    const description = form.getValues('description');
    const speciesData = form.getValues('speciesData') || '';

    if (!imagePreview) {
      toast({ variant: 'destructive', title: 'Please select an image first.' });
      return;
    }
    if (!description) {
        toast({ variant: 'destructive', title: 'Please provide a description.' });
        return;
    }

    startTransition(async () => {
      const result = await suggestKeywordsAction({
        imageDataUri: imagePreview,
        description,
        speciesData,
      });

      if (result.error) {
        toast({ variant: 'destructive', title: 'AI Error', description: result.error });
      } else if (result.keywords) {
        setSuggestedKeywords(Array.from(new Set([...suggestedKeywords, ...result.keywords])));
        toast({ title: 'Keywords Suggested!', description: 'AI has suggested new keywords for your upload.' });
      }
    });
  };

  function onSubmit(values: UploadFormValues) {
    // Here you would typically handle the form submission,
    // e.g., upload to a server/storage
    console.log({ ...values, keywords: suggestedKeywords });
    toast({ title: 'Upload Successful!', description: 'Your data has been submitted.' });
    form.reset();
    setImagePreview(null);
    setSuggestedKeywords([]);
  }

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-4">
                      {imagePreview && <Image src={imagePreview} alt="Preview" width={80} height={80} className="rounded-md object-cover" />}
                       <Input
                          id="picture"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => {
                            field.onChange(e.target.files);
                            handleImageChange(e);
                          }}
                        />
                      <label htmlFor="picture" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 cursor-pointer">
                        <div>
                          <Paperclip className="mr-2 h-4 w-4"/>
                           {imagePreview ? 'Change Image' : 'Select Image'}
                        </div>
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe your observation, the location, and any other relevant details." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="speciesData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Species Data (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Add any known species data, like scientific name or characteristics." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="latitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Latitude</FormLabel>
                    <FormControl><Input type="number" step="any" placeholder="e.g., 40.7128" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="longitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Longitude</FormLabel>
                    <FormControl><Input type="number" step="any" placeholder="e.g., -74.0060" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Card className="bg-muted/50">
              <CardHeader>
                <div className="flex justify-between items-center flex-wrap gap-4">
                    <CardTitle className="text-lg">Keywords</CardTitle>
                    <Button type="button" onClick={handleSuggestKeywords} disabled={isPending}>
                        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
                        Suggest with AI
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                {suggestedKeywords.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {suggestedKeywords.map((keyword) => (
                            <Badge key={keyword} variant="secondary">
                                {keyword}
                                <button type="button" className="ml-1.5" onClick={() => setSuggestedKeywords(current => current.filter(k => k !== keyword))}>
                                    <X className="h-3 w-3" />
                                    <span className="sr-only">Remove {keyword}</span>
                                </button>
                            </Badge>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">Click "Suggest with AI" to get keyword ideas for your contribution.</p>
                )}
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full">
              <Send className="mr-2 h-4 w-4" />
              Submit Contribution
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
