export default function Home() {
  return (
    <main>
      <div className="py-30 text-center bg-background h-auto text-brand">
        <h1 className="text-8xl font-kaf">المدينة المنورة</h1>
        <h1 className="text-8xl font-amiri">المدينة المنورة</h1>
        <h1 className="text-8xl font-typokar">المدينة المنورة</h1>
        <h1 className="text-8xl font-liftaswash">المدينة المنورة</h1>
      </div>
      <footer
        className="h-screen bg-auto bg-center bg-no-repeat w-full"
        style={{ backgroundImage: "url(/images/footer.jpg)" }}
      >
        freer
      </footer>
    </main>
  );
}
