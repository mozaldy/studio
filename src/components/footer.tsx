export function Footer() {
  return (
    <footer className="w-full border-t">
      <div className="container mx-auto flex h-16 items-center justify-center px-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} OrbitFolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
