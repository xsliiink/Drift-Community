interface PostCardProps{
    post: {
        id: number;
        username: string;
        account: string;
        image: string;
        text: string;
        date: string;
    };
}

export default function PostCard({post}: PostCardProps){
    return (
        <div style = {{
            marginBottom:20,
            padding: 15,
            border: "1px solid #ccc",
            borderRadius:10,
            background: "#fafafa"
        }}>
            <div style ={{marginBottom: 10}}>
                <strong>{post.username}</strong>
                <br />
                <small>{post.account}</small>
                <br />
                <small>{post.date}</small>
            </div>

            <img src="{post.image}" alt="post" style={{width: "100%",borderRadius: 10}} />

            <p style={{marginTop: 10}}>{post.text}</p>
        </div>
    )
}