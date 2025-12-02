import {useAuth} from '../context/AuthContext';
import {useState} from 'react';
import PostCreator from '../components/PostCreator';
import PostCard from '../components/PostCard';

interface Post{
    id :number;
    username: string;
    account: string;
    image: string;
    text: string;
    date: string;
}

export default function Home(){
    const [posts,setPosts] = useState<Post[]>([]);
    const {user} = useAuth();

    if (!user) {
        return <p>Please connect your wallet first</p>; // или ConnectWallet     компонент
    }

    const addPost = (image: string,text: string) => {
        //Создаем пост и он должен соответсовать интерфейсу Post
        const newPost: Post = {
            id: posts.length + 1,
            username: user.username,
            account: user.account,
            image,
            text,
            date : new Date().toLocaleString(),
        };

        setPosts([newPost, ...posts]);
    }

    return (
            <div style ={{padding: 20}}>
                <h1>Drift Feed</h1>

                <PostCreator onCreate = {addPost}/>

                <div style={{marginTop : 30}}>
                    {posts.length === 0 ? (
                        <p>No posts yet.Be the first to share your drift experience!</p>
                    ) : (
                        posts.map((post) => <PostCard key = {post.id} post = {post}/>)
                    )}
                </div>
            </div>
        );
    // Здесь можно добавить логику для загрузки постов из смарт-контракта или другого источника
}