import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { adduser, chexbox, deleteimg, deleteuser, edituser, getuser } from '../reducer/todoAsyncSlice'
import type { AppDispatch, RootState } from '../store/store'
import { useNavigate } from 'react-router-dom';

const IMAGE = "http://37.27.29.18:8001";

type Todo = {
    id: number,
    name: string,
    description: string,
    isCompleted: boolean,
    images: Image[]
}
type Image = {
    id: number
    imageName: string
}

const AsyncRedux = () => {
    const data = useSelector((state: RootState) => state.todoAsync.data)
    const dispatch: AppDispatch = useDispatch()
    const [editname, seteditname] = useState<string>("")
    const [editdesc, seteditdesc] = useState<string>("")
    const [editidx, seteditidx] = useState<number | null>(null)
    const [editmodal, seteditmodal] = useState<boolean>(false)
    const [name, setname] = useState<string>("")
    const [desc, setdesc] = useState<string>("")
    const [image, setImage] = useState<FileList | null>(null)
    const [addmodal, setaddmodal] = useState<boolean>(false)
    const navigate=useNavigate()

    useEffect(() => {
        dispatch(getuser())
    }, [dispatch])


    const openemodl = (el: Todo) => {
        seteditdesc(el.description)
        seteditname(el.name)
        seteditmodal(true)
        seteditidx(el.id)
    }

    function edited() {
        let editu = {
            name: editname,
            description: editdesc,
            id: editidx,
        }
        dispatch(edituser(editu))
        seteditmodal(false)
    }

    function addd() {
        if (!image) return;
        let newuser = {
            name: name,
            description: desc,
            images: image[0],
        }
        dispatch(adduser(newuser))
        setaddmodal(false)
    }


    return (
        <div>
            <button onClick={() => setaddmodal(true)}>adduser</button>
            {
                addmodal && (
                    <dialog open>
                        <input type="text" value={name} onChange={(el) => setname(el.target.value)} />
                        <input type="text" value={desc} onChange={(el) => setdesc(el.target.value)} />
                        <input type="file" onChange={(el) => setImage(el.target.files)} />
                        <button onClick={addd}>add</button>
                        <button onClick={() => setaddmodal(false)}>cancel</button>
                    </dialog>
                )
            }
            {
                editmodal && (
                    <dialog open>
                        <input type="text" value={editname} onChange={(el) => seteditname(el.target.value)} />
                        <input type="text" value={editdesc} onChange={(el) => seteditdesc(el.target.value)} />
                        <button onClick={edited}>edit</button>
                        <button onClick={() => seteditmodal(false)}>cancel</button>
                    </dialog>
                )
            }
            {
                data?.map((el: Todo) => {
                    return (
                        <div key={el.id}>
                            <h1>{el.name}</h1>
                            <h1>{el.description}</h1>
                            <h1 style={{ color: el.isCompleted ? "green" : "red" }}> {el.isCompleted ? "active" : "inactive"}</h1>
                            {
                                el.images.map((elem) => {
                                    return (
                                        <div key={elem.id}>
                                            <img src={`${IMAGE}/images/${elem.imageName}`} alt="" style={{ width: "200px", height: "200px" }} />
                                            <button onClick={() => dispatch(deleteimg(elem.id))}>deleteimg</button>
                                        </div>
                                    )
                                })
                            }
                            <input type="checkbox" checked={el.isCompleted}
                             onChange={() => dispatch(chexbox({id: el.id, isCompleted: !el.isCompleted,}))}/>
                            <button onClick={() => dispatch(deleteuser(el.id))}>delete</button>
                            <button onClick={() => openemodl(el)}>edit</button>
                            <button onClick={()=> navigate(`/infobyid/${el.id}`)}>info</button>
                            <hr />
                        </div>
                    )
                })
            }
        </div>
    )
}

export default AsyncRedux
