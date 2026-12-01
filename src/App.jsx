import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";

const countriesPromise = async () => {
  const res = await fetch("https://openapi.programming-hero.com/api/all");
  return res.json();
};

const countriesPromiseData = countriesPromise();

function App() {
  return (
    <>
      <Suspense fallback={<p>Data are loading...</p>}>
        <Countries countriesPromise={countriesPromiseData}></Countries>
      </Suspense>
    </>
  );
}

export default App;
