import { makeAutoObservable, runInAction } from "mobx";

const Api = "http://37.27.29.18:8001/api/to-dos";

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

export class Todos {
    data: Todo[] = [];

    constructor() {
        makeAutoObservable(this);
    }

    async getuser() {
        try {
            const res = await fetch(Api);
            const json = await res.json();
            runInAction(() => {
                this.data = json.data;
            });
        } catch (error) {
            console.error(error);
        }
    }

    async deleteuser(id: number) {
        try {
            await fetch(`${Api}?id=${id}`, { method: "DELETE" });
            runInAction(() => {
                this.data = this.data.filter((el) => el.id !== id);
            });
        } catch (error) {
            console.error(error);
        }
    }

    async deleteimg(imageId: number, todoId: number) {
        try {
            await fetch(`${Api}/images/${imageId}`, { method: "DELETE" });
            runInAction(() => {
                const todo = this.data.find((el) => el.id === todoId);
                if (todo) {
                    todo.images = todo.images.filter((img) => img.id !== imageId);
                }
            });
        } catch (error) {
            console.error(error);
        }
    }

    async edituser(elem: Partial<Todo> & { id: number }) {
        try {
            await fetch(`${Api}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(elem),
            });
            runInAction(() => {
                const index = this.data.findIndex((el) => el.id === elem.id);
                if (index !== -1) {
                    this.data[index] = { ...this.data[index], ...elem };
                }
            });
        } catch (error) {
            console.error(error);
        }
    }

    async adduser(elem: Omit<Todo, "id">) {
        try {
            const formData = new FormData();
            formData.append("Name", elem.name);
            formData.append("Description", elem.description);
            if (elem.images && elem.images instanceof File) {
                formData.append("Images", elem.images);
            }

            const res = await fetch(Api, {
                method: "POST",
                body: formData,
            });

            const json = await res.json();
            runInAction(() => {
                this.data.push(json.data);
            });
        } catch (error) {
            console.error(error);
        }
    }

    async chexbox(todo: Todo) {
        try {
            const newStatus = !todo.isCompleted;
            await fetch(`${Api}/completed?id=${todo.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isCompleted: newStatus }),
            });
            runInAction(() => {
                const index = this.data.findIndex((el) => el.id === todo.id);
                if (index !== -1) {
                    this.data[index].isCompleted = newStatus;
                }
            });
        } catch (error) {
            console.error(error);
        }
    }
}

export const todos = new Todos();
