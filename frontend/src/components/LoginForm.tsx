
import {useAuth} from '../context/AuthContext';
import {useState} from 'react';
import {ethers} from'ethers';
import UserRegistryAbi from "../../../artifacts/contracts/UserRegistry.sol/UserRegistry.json";
import {useNavigate} from 'react-router-dom';

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export default function LoginForm(){
    const {user,setUser} = useAuth(); 
    const [loading,setLoading] = useState<boolean>(false);
    const [error,setError] = useState<string>("");
    const navigate = useNavigate();

    const account = user?.account || null;

    async function handleLogin(): Promise<void>{
        if (!account){
            setError("Please connect your wallet first");
            return;
        }

        setLoading(true);
        setError("");

        try{
            //looks for ethereum extension in the browser,can read blockchain data
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            //передает транзакцию в блокчейн от имени пользователя,спрашивая разрешение.Нам нужен,чтобы подтвердить личность пользователя подписью
            const signer = provider.getSigner();
            //Создаем объкт contract и связываем его с signer.Это позволяет нам вызывать функции контракта,которые требуют подписи пользователя
            const contract = new ethers.Contract(contractAddress,UserRegistryAbi.abi,signer);


            //Checking the registration
            const registered = await contract.isRegistered(account);
            if(!registered){
                setError("User is not registered.Redirecting...");
                setTimeout(() => navigate("/register"),1500);
                return;
            }

            const userData = await contract.getUser(account);

            setUser({
                username: userData.username,
                account: account
            })

            navigate("/home");

        }catch(err: any){
            console.error("Login error:",err);
            setError("Login failed" + (err.message || "unknown error"));
        }

        setLoading(false);
    };

    return (
        <div className='login-box'>
            <h2>Login</h2>

            {account? (
                <button onClick={handleLogin} disabled = {loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            ) : (
                <p>Please connect MetaMask through ConnectWallet</p>
            )}

            {error && <p style={{color:"red"}}>{error}</p>}
        </div>
    );
}