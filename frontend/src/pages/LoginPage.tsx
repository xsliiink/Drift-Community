import {useAuth} from '../context/AuthContext';
import LoginForm from '../components/LoginForm';
import ConnectWallet from '../components/ConnectWallet';

export default function LoginPage(){

    const {user,setUser} = useAuth();

    return(
        <div style={{padding: 20}}>
            <h1>Login</h1>
            {!user ?.account ? (
                <ConnectWallet
                    onConnect={(account) =>
                        setUser({username: "",account})
                    }
                />
            ) : (
                <LoginForm/>
            )}
        </div>
    );
}