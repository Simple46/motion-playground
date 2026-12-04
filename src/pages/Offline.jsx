import OfflineGame from "../components/offline/OfflineGame";

export default function Offline() {
  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-12">
        <p className="label mb-4">
          <span className="text-accent">Bonus</span> — Offline game
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Offline game
        </h1>
        <p className="mt-4 max-w-xl text-lg text-paper/60">
          This game appears automatically when your connection drops. It uses your current
          theme, so try it with a different palette.
        </p>
      </header>

      <div className="flex justify-center">
        <OfflineGame />
      </div>

      <p className="mx-auto mt-10 max-w-md text-center text-sm text-paper/50">
        To see the real offline screen: open DevTools, go to Network, and set throttling
        to Offline.
      </p>
    </main>
  );
}
