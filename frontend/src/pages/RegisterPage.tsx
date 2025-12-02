import { useState } from "react";
import ConnectWallet from "../components/ConnectWallet";
import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
  const [account, setAccount] = useState<string | null>(null);

  return (
    <div style={{ padding: 20 }}>
      <h1>Register</h1>

      {!account ? (
        <ConnectWallet onConnect={setAccount} />
      ) : (
        <RegisterForm 
        account={account}
        contractAddress="0x5FbDB2315678afecb367f032d93F642f64180aa3"
         />
      )}
    </div>
  );
}
