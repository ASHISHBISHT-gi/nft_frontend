import "./App.css";
import main from "./assets/images/image-equilibrium.jpg";
import diamond from "./assets/images/icon-ethereum.svg";
import clock from "./assets/images/icon-clock.svg";
import avatar from "./assets/images/image-avatar/svg";
function App() {
  return (
    <>
      <div className="flex  box-border pl-6 pr-6 h-dvh items-center justify-center bg-(--main) ">
        <main className="font-(family-name:--font-outfit) p-5 box-border rounded-2xl bg-(--card) sm:w-[25%]">
          <img className="rounded-2xl md:aspect-square sm:w-[100%]" src={main} alt="main" />
          <div>
            <h1 className="font-[600] text-2xl mt-3 mb-3 text-(--white)">Equilibrium #3429</h1>
            <p className="text-[18px] mb-3 text-(--blue500)">
              Our Equilibrium collection promotes <br />
              balance and calm.
            </p>
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <img className="aspect-square w-[1rem]" src={diamond} alt="diamond" />
                <h2 className="text-lg text-(--cyan) font-[600]">0.041 ETH</h2>
              </div>
              <div className="flex gap-2 items-center">
                <img className="aspect-square" src={clock} alt="clock" />
                <p className="text-[18px] font-[500] text-(--blue500)">3 days left</p>
              </div>
            </div>
            <hr className="mt-3 mb-3 text-(--line)"/>
          </div>
          <header className="flex items-center gap-4">
            <img className="aspect-square w-[13%] rounded-[50%] outline-none border border-white border-2" src={avatar} alt="avatar" />
            <div>
            <p className="text-[18px] inline font-[600] text-(--white)"><span className="text-(--blue500)">Creation of</span> Jules Wyvren</p>
            </div>
          </header>
        </main>
      </div>
    </>
  );
}

export default App;
