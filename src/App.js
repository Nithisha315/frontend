import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import AtomicHabits from "./pages/books/AtomicHabits";
import TheAlchemist from "./pages/books/TheAIchemist";
import RichDadPoorDad from "./pages/books/RichDadPoorDad";
import Ikigai from "./pages/books/Ikigai";
import DeepWork from "./pages/books/DeepWork";
import ThinkLikeAMonk from "./pages/books/ThinkLikeAMonk";

import JamesClear from "./pages/authors/JamesClear";
import PauloCoelho from "./pages/authors/PauloCoelho";
import RobertKiyosaki from "./pages/authors/RobertKiyosaki";
import HectorGarcia from "./pages/authors/HectorGarcia";
import CalNewport from "./pages/authors/CalNewport";
import JayShetty from "./pages/authors/JayShetty";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/books" element={<Books />} />
        <Route path="/books/atomic-habits" element={<AtomicHabits />} />
        <Route path="/books/the-aichemist" element={<TheAlchemist />} />
        <Route path="/books/rich-dad-poor-dad" element={<RichDadPoorDad />} />
        <Route path="/books/ikigai" element={<Ikigai />} />
        <Route path="/books/deep-work" element={<DeepWork />} />
        <Route path="/books/think-like-a-monk" element={<ThinkLikeAMonk />} />

        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/james-clear" element={<JamesClear />} />
        <Route path="/authors/paulo-coelho" element={<PauloCoelho />} />
        <Route path="/authors/robert-kiyosaki" element={<RobertKiyosaki />} />
        <Route path="/authors/hector-garcia" element={<HectorGarcia />} />
        <Route path="/authors/cal-newport" element={<CalNewport />} />
        <Route path="/authors/jay-shetty" element={<JayShetty />} />

        <Route path="/about" element={<About />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;