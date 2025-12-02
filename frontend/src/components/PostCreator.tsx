import {useState} from 'react';

interface PostCreatorProps{
    onCreate: (image: string,text: string) => void;
}

export default function PostCreator({onCreate}: PostCreatorProps){
    const [image,setImage] = useState('');
    const [text,setText] = useState('');


    //типизация эвента для инпута типа файл     
    const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if(!file) return;


        //стандартный браузерный API,который умеет читать файлы и превращать их в текст
        const reader = new FileReader();
        //говорим,что кога ридер прочитает файл,нужно вызвать эту функцию.Сохраняем результат в стейт
        reader.onload = () => setImage(reader.result as string);
        //превращает файл в data URL(строка,которая содержит в себе все данные файла в кодировке base64)
        reader.readAsDataURL(file);
    };

    const submit = () => {
        if (!image) return alert("Upload an image");
        if (!text) return alert("Write something...");

        onCreate(image,text);

        setImage('');
        setText('');
    };

    return (
        <div style={{marginBottom: 30}}>
            <h3>Create a Post</h3>
            
            <input type="file" accept='image/*' onChange={handleImage} />

            <textarea
            value={text}
            placeholder='Describe your drift experience...'
            onChange={(e) => setText(e.target.value)}
            style={{width: "100%",height: 80,marginTop: 10}}
             />

             <button style={{marginTop: 10}} onClick={submit}>
                Publish
             </button>

             {image && (
                <div style={{marginTop: 10}}>
                    <img src= {image} alt="preview" style={{width:200,borderRadius: 8}} />
                </div>
             )}
        </div>
    );
}