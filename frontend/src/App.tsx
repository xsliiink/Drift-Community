import { useState } from "react";
import ConnectWallet from "./components/ConnectWallet";
import RegisterForm from "./components/RegisterForm";

function App() {
  const [account, setAccount] = useState<string | null>(null);

  return (
    <div style={{ padding: 20 }}>
      <h1>Drift Blockchain App</h1>

      {!account ? (
        <ConnectWallet onConnect={setAccount} />
      ) : (
        <>
          <p>Connected: {account}</p>
          <RegisterForm account={account} />
        </>
      )}
    </div>
  );
}

export default App;
