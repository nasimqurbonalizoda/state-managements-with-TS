import React, { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { dataAtom, getUserAtom, addUserAtom, editUserAtom, toggleCheckboxAtom, deleteUserAtom, } from "../storeJotai/asyncTodos";
import { useNavigate } from "react-router-dom";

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

const IMAGE = "http://37.27.29.18:8001";

const AsyncJotai = () => {
    const [data, setData] = useAtom(dataAtom);
    const [, getUsers] = useAtom(getUserAtom);
    const [, addUser] = useAtom(addUserAtom);
    const [, editUser] = useAtom(editUserAtom);
    const [, toggleCheckbox] = useAtom(toggleCheckboxAtom);
    const [, deleteUser] = useAtom(deleteUserAtom);

    const [addModal, setAddModal] = useState(false);
    const [editModal, setEditModal] = useState(false);

    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    const [image, setImage] = useState<File | null>(null);

    const [editIdx, setEditIdx] = useState<number | null>(null);
    const [editName, setEditName] = useState("");
    const [editDesc, setEditDesc] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        getUsers();
    }, [getUsers]);

    const openEditModal = (todo: Todo) => {
        setEditIdx(todo.id);
        setEditName(todo.name);
        setEditDesc(todo.description);
        setEditModal(true);
    };

    const handleEdit = () => {
        if (editIdx === null) return;
        editUser({ id: editIdx, name: editName, description: editDesc, isCompleted: false, images: [] });
        setEditModal(false);
    };

    const handleAdd = () => {
        addUser({ name, description: desc, images: image || undefined });
        setAddModal(false);
        setName("");
        setDesc("");
        setImage(null);
    };

    return (
        <div>
            <button onClick={() => setAddModal(true)}>Add User</button>

            {addModal && (
                <dialog open>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
                    <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" />
                    <input type="file" onChange={(e) => e.target.files && setImage(e.target.files[0])} />
                    <button onClick={handleAdd}>Add</button>
                    <button onClick={() => setAddModal(false)}>Cancel</button>
                </dialog>
            )}

            {editModal && (
                <dialog open>
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} />
                    <input type="text" value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
                    <button onClick={handleEdit}>Edit</button>
                    <button onClick={() => setEditModal(false)}>Cancel</button>
                </dialog>
            )}

            {Array.isArray(data) && data.map((todo) => (
                <div key={todo.id}>
                    <h2>{todo.name}</h2>
                    <p>{todo.description}</p>
                    <p style={{ color: todo.isCompleted ? "green" : "red" }}>
                        {todo.isCompleted ? "Active" : "Inactive"}
                    </p>

                    {todo.images.map((img) => (
                        <div key={img.id}>
                            <img src={`${IMAGE}/images/${img.imageName}`} alt="" width={200} height={200} />
                        </div>
                    ))}

                    <input
                        type="checkbox"
                        checked={todo.isCompleted}
                        onChange={() => toggleCheckbox(todo)}
                    />
                    <button onClick={() => deleteUser(todo.id)}>Delete</button>
                    <button onClick={() => openEditModal(todo)}>Edit</button>
                    <button onClick={() => navigate(`/infobyid/${todo.id}`)}>Info</button>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default AsyncJotai;
