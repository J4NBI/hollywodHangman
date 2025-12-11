import kinosaalMobile from "./images/kinosaal_mobile.png";
import LogInInput from "./components/LogInInput";

function App() {
  return (
    <div className="App">
      <div className="bg-[linear-gradient(360deg,rgba(244,241,222,1)_5%,_rgba(230,230,230,1)_49%,_rgba(224,122,95,1)_100%)] h-[100vh]">
        <div
          className="h-[100vh] bg-cover bg-center flex justify-center items-center "
          style={{ backgroundImage: `url(${kinosaalMobile})` }}
        >
          <div className="flex items-center flex-col p-8 h-[90%] w-[90%] bg-three/80 border-2 rounded-md border-two max-w-[700px]">
            <div className="self-start text-five overflow-hidden border-r-4 border-black whitespace-nowrap text-xl font-mono animate-typewriter">
              HOLLYWOOD HANGMAN
            </div>
            <LogInInput />
            {/*<button className="btn">REGELN</button>
            <button className="btn bg-one">SPIELEN</button>*/}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
