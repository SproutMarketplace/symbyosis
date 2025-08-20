import { UploadForm } from './upload-form';

export default function UploadPage() {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="space-y-4 mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Contribute to Symbiosis</h1>
          <p className="text-muted-foreground">
            Upload your findings and help grow our collective knowledge. Use our AI assistant to get keyword suggestions.
          </p>
        </div>
        <UploadForm />
      </div>
    </div>
  );
}
