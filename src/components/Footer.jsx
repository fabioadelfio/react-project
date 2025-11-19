export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 pt-5">
      <div className="container">
        <p className="mb-0">&copy; {new Date().getFullYear()} CINEMAX. Tutti i diritti riservati.</p>
      </div>
    </footer>
  );
}