import React from "react";

declare global {
  interface Window {
    ethereum?: any;
  }
}//looking for any ethereum extenion in the browser

interface ConnectWalletProps {
  onConnect: (account: string) => void;
}//тайп скрипт интерфейс,который говорит,что мы должны передать string значение в onConnect из App.tsx

export default function ConnectWallet({ onConnect }: ConnectWalletProps) {//создаем пропс и вытяиваем оттуда одно из значений
  async function connect() {
    if (!window.ethereum) {
      alert("MetaMask was not found. Install extension");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      onConnect(accounts[0]); // отдаём адрес вверх в App.tsx
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <button onClick={connect}>
      Connect MetaMask
    </button>
  );
}
