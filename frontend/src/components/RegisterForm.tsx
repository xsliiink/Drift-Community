import {useState,FormEvent} from'react';
import { ethers } from "ethers";
import UserRegistryAbi from "../../../artifacts/contracts/UserRegistry.sol/UserRegistry.json";


interface RegisterFormProps{
    account: string | null;
    contractAddress: string;
}

export default function RegisterForm({account}:RegisterFormProps){
    const [username,setUsername] = useState("");

    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

   const registerUser = async () => {
    if(!account) return alert("Connect your wallet first");
    if (!username) return alert("Enter username");

    try{
        const provider = new ethers.providers.Web3Provider(window.ethereum);//берем встроенный в браузер кошелек и делаем из него провайдер,уметт только читать данные из блокчейна
        const signer = provider.getSigner();//позволяет подписывать транзакции от имени пользователя
        const contract = new ethers.Contract(contractAddress,UserRegistryAbi.abi,signer);

        const tx = await contract.registerUser(username);//RegisterUser функция из смарт контракта которую мы вызываем с помощью contract
        await tx.wait(); 

        alert(`User ${account} registered!`);
        setUsername("");
        }catch(err){
            console.error(err);
            alert("Registration failed");
        }
   };

   return(
    <div style={{padding:20}}>
        {account ? (
            <div>
                <input 
                type="text" 
                placeholder='Enter a username'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                />
                <button onClick={registerUser}>Register</button>
            </div>
        ) : (
            <p>Please connect MetaMask through ConnectWallet</p>
        )}
    </div>
   )
}