import './App.css'
import Balance from "./components/Balance.jsx";
import Operation from "./components/Operation.jsx";
import {useState} from "react";

function App() {
    const [balance, setBalance] = useState(0);

    const deposit = amount => setBalance(balance + amount);
    const withdraw = amount => setBalance(balance - amount >= 0 ? balance - amount : amount);


  return (
      <div>
        <Balance balance={balance} />
        <Operation deposit={deposit} withdraw={withdraw} />
      </div>
  )
}

export default App
