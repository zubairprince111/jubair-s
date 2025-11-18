export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-background border-t">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} Abdullah Al Jubair Prince. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
