import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const api = "http://37.27.29.18:8001/api/to-dos";
type Todo = {
    id: number
    name: string
    description: string
    isCompleted: boolean
    images: Image[]
}
type Image = {
    id: number
    imageName: string
}

const Infobyid = () => {
    const [data, setdata] = useState<Todo[]>([])
    const navigate = useNavigate()
    const [loading, setloading] = useState(true)
    const { id } = useParams()
    async function getuser() {
        try {
            let res = await fetch(`${api}/${id}`)
            let data = await res.json()
            setdata(data.data)
        } catch (error) {
            console.error(error);
        } finally {
            setloading(false)
        }
    }

    useEffect(() => {
        getuser()
    }, [id])

    if (loading) {
        return null
    }

    return (
        <div>
            <h1>{data?.name}</h1>
            <h1>{data?.description}</h1>
            <h1 style={{ color: data?.isCompleted ? "green" : "red" }}>{data?.isCompleted ? "active" : "inactive"}</h1>
            {data.images.map(img => (
                <img key={img.id} src={`http://37.27.29.18:8001/images/${img.imageName}`} alt="" style={{ width: 200, height: 200 }} />
            ))}
            <button onClick={() => navigate(-1)}>go back</button>
        </div>
    )
}

export default Infobyid
