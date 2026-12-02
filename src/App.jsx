import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";

const countriesPromise = async () => {
  const res = await fetch("https://openapi.programming-hero.com/api/all");
  const data = await res.json();
  
  return [...data].sort((a, b) => 
  a.name.common.localeCompare(b.name.common)
  )
};

const countriesPromiseData = countriesPromise();

function App() {
  return (
    <main>
      <header className="hero">
        <h1>🌍 Explore Countries</h1>
        <p>Flags, capitals, populations and more, all in one place.</p>
      </header>

      <Suspense
        fallback={
          <div className="loader">
            <div className="spinner"></div>
            <p>Data is loading...</p>
          </div>
        }
      >
        <Countries countriesPromise={countriesPromiseData} />
      </Suspense>
    </main>
  );
}

export default App;
