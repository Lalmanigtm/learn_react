export function Home() {

  function callFun(){
    alert("function called")
  }
  return (
    <>
      <h1> Saurab Gautam </h1>
      <img src="../assets/hero.png" alt="Snil Sidhu" className="photo" />
      <div>
        <ul>
          <li>Invent New Traffic Light </li>
          <li>Invent New Traffic Light </li>
          <li>Invent New Traffic Light </li>
        </ul>
        <button onClick={callFun()}>Click Me</button>
      </div>
    </>
  );
}
