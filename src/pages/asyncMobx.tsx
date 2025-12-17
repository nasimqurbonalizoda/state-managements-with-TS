import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { todos,  } from '../storemobx/asyncTodos';
import { useNavigate } from 'react-router-dom';

const IMAGE = "http://37.27.29.18:8001";

 type Image = {
    id: number;
    imageName: string;
};
 type Todo = {
    id: number;
    name: string;
    description: string;
    isCompleted: boolean;
    images: Image[];
};

const AsyncMobx = observer(() => {
    const [editname, seteditname] = useState<string>("");
    const [editdesc, seteditdesc] = useState<string>("");
    const [editidx, seteditidx] = useState<number | null>(null);
    const [editmodal, seteditmodal] = useState<boolean>(false);
    const [name, setname] = useState<string>("");
    const [desc, setdesc] = useState<string>("");
    const [image, setImage] = useState<File | null>(null);
    const [addmodal, setaddmodal] = useState<boolean>(false);

    const navigate = useNavigate();

    useEffect(() => {
        todos.getuser();
    }, []);

    const openemodl = (el: Todo) => {
        seteditdesc(el.description);
        seteditname(el.name);
        seteditmodal(true);
        seteditidx(el.id);
    };

    const edited = () => {
        if (editidx !== null) {
            todos.edituser({ id: editidx, name: editname, description: editdesc });
            seteditmodal(false);
        }
    };

    const addd = () => {
        if (!name || !desc) return;
        // todos.adduser({ name, description: desc, images: image as any });
        setaddmodal(false);
        setname("");
        setdesc("");
        setImage(null);
    };

    return (
        <div>
            <button onClick={() => setaddmodal(true)}>adduser</button>

            {addmodal && (
                <dialog open>
                    <input type="text" value={name} onChange={(e) => setname(e.target.value)} />
                    <input type="text" value={desc} onChange={(e) => setdesc(e.target.value)} />
                    <input type="file" onChange={(e) => setImage(e.target.files?.[0] || null)} />
                    <button onClick={addd}>add</button>
                    <button onClick={() => setaddmodal(false)}>cancel</button>
                </dialog>
            )}

            {editmodal && (
                <dialog open>
                    <input type="text" value={editname} onChange={(e) => seteditname(e.target.value)} />
                    <input type="text" value={editdesc} onChange={(e) => seteditdesc(e.target.value)} />
                    <button onClick={edited}>edit</button>
                    <button onClick={() => seteditmodal(false)}>cancel</button>
                </dialog>
            )}

            {todos.data.map((el: Todo) => (
                <div key={el.id}>
                    <h1>{el.name}</h1>
                    <h1>{el.description}</h1>
                    <h1 style={{ color: el.isCompleted ? "green" : "red" }}>
                        {el.isCompleted ? "active" : "inactive"}
                    </h1>

                    {el.images.map((img) => (
                        <div key={img.id}>
                            <img src={`${IMAGE}/images/${img.imageName}`} alt="" style={{ width: 200, height: 200 }} />
                            <button onClick={() => todos.deleteimg(img.id, el.id)}>deleteimg</button>
                        </div>
                    ))}

                    <input type="checkbox" checked={el.isCompleted} onChange={() => todos.chexbox(el)} />
                    <button onClick={() => todos.deleteuser(el.id)}>delete</button>
                    <button onClick={() => openemodl(el)}>edit</button>
                    <button onClick={() => navigate(`/infobyid/${el.id}`)}>info</button>
                    <hr />
                </div>
            ))}
        </div>
    );
});

export default AsyncMobx;
