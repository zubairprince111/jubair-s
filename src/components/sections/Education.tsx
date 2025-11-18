import { GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Education
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            My academic background and qualifications.
          </p>
        </div>
        <div className="flex justify-center">
          <Card className="w-full max-w-2xl">
            <CardHeader className="items-center text-center">
              <GraduationCap className="h-12 w-12 text-primary mb-4" />
              <CardTitle>International University of Business Agriculture and Technology</CardTitle>
              <CardDescription>2023 - 2027</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg font-medium text-foreground">
                Bachelor of Engineering - BE, Computer Science and Engineering
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
