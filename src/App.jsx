import "./App.css";

function App() {
  return (
    <>
      <div className="flex  box-border pl-6 pr-6 h-dvh items-center bg-amber-300 ">
        <main className="font-(family-name:--font-outfit) p-5 box-border rounded-2xl bg-amber-800">
          <img className="rounded-2xl" src="../images/image-equilibrium.jpg" alt="main" />
          <div>
            <h1 className="text-2xl mt-3 mb-3 text-(--white)">Equilibrium #3429</h1>
            <p className="text-[18px] mb-3">
              Our Equilibrium collection promotes <br />
              balance and calm.
            </p>
            <div className="flex justify-between border">
              <div className="flex gap-2 items-center">
                <img className="aspect-square w-[1rem]" src="../images/icon-ethereum.svg" alt="diamond" />
                <h2 className="text-lg text-(--cyan)">0.0.41ETH</h2>
              </div>
              <div className="flex gap-2 items-center">
                <img className="aspect-square" src="../images/icon-clock.svg" alt="clock" />
                <p className="text-[18px]">3 days left</p>
              </div>
            </div>
            <hr className="mt-3 mb-3 bg-(--line)"/>
          </div>
          <header className="flex items-center gap-4 border">
            <img className="aspect-square w-[13%] rounded-[50%] outline-none border border-white" src="../images/image-avatar.png" alt="avatar" />
            <p className="text-[18px]">Creation of Jules Wyvren</p>
          </header>
        </main>
      </div>
    </>
  );
}

export default App;
