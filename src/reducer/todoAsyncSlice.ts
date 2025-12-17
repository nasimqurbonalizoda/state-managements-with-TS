import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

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
type AddTodo = {
    name: string
    description: string
    images?: File
}


export const getuser = createAsyncThunk("todoAsync/getuser", async () => {
    try {
        let res = await fetch(api)
        let data = await res.json()
        return data.data
    } catch (error) {
        console.error(error);

    }
})
export const deleteuser = createAsyncThunk("todoAsync/deleteuser", async (id: number, { dispatch }) => {
    try {
        await fetch(`${api}?id=${id}`, {
            method: "DELETE"
        })
        dispatch(getuser())
    } catch (error) {
        console.error(error);

    }
})

export const deleteimg = createAsyncThunk("todoAsync/deleteimg", async (id: number, { dispatch }) => {
    try {
        await fetch(`${api}/images/${id}`, {
            method: "DELETE"
        })
        dispatch(getuser())
    } catch (error) {
        console.error(error);
    }
})

export const edituser = createAsyncThunk("todoAsync/edituser", async (elem: any, { dispatch }) => {
    try {
        await fetch(`${api}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(elem)
        })
        dispatch(getuser())
    } catch (error) {
        console.error(error);

    }
})

export const chexbox = createAsyncThunk("todoAsync/chexbox", async (elem: any, { dispatch }) => {
    console.log(elem);
    try {
        await fetch(`http://37.27.29.18:8001/completed?id=${elem.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                isCompleted: elem.isCompleted,
            }),
        })
        dispatch(getuser())
    } catch (error) {
        console.error(error);

    }
})

export const adduser = createAsyncThunk<void, AddTodo>(
    "todoAsync/adduser",
    async ({ name, description, images }, { dispatch }) => {
        try {
            const formData = new FormData()
            formData.append("Name", name)
            formData.append("Description", description)
            if (images) {
                formData.append("Images", images)
            }
            await fetch(api, {
                method: "POST",
                body: formData
            })
            dispatch(getuser())
        } catch (error) {
            console.error(error)
        }
    }
)
type TodoState = {
    data: Todo[]
}

const initialState: TodoState = {
    data: [],
}



export const todoAsyncSlice = createSlice({
    name: 'todoAsync',
    initialState: {
        data: []
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getuser.fulfilled, (state, action) => {
            state.data = action.payload
        })
    }
})

export const { } = todoAsyncSlice.actions

export default todoAsyncSlice.reducer