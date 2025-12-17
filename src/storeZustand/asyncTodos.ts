import { create } from "zustand";

const API = "http://37.27.29.18:8001/api/to-dos";

export type Image = {
  id: number;
  imageName: string;
};

export type Todo = {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  images: Image[];
};

export type AddTodo = {
  name: string;
  description: string;
  images?: File;
};

type ZustandStore = {
  data: Todo[];
  getTodo: () => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
  addUser: (newUser: AddTodo) => Promise<void>;
  editUser: (user: Todo) => Promise<void>;
  toggleCheckbox: (user: Todo) => Promise<void>;
};

export const useZustand = create<ZustandStore>((set, get) => ({
  data: [],
  
  getTodo: async () => {
  try {
    const res = await fetch(API);
    const json = await res.json();
    set({ data: Array.isArray(json) ? json : json.data || [] });
  } catch (error) {
    console.error(error);
    set({ data: [] }); 
  }
},

  deleteTodo: async (id) => {
    try {
      await fetch(`${API}?id=${id}`, { method: "DELETE" });
      await get().getTodo();
    } catch (error) {
      console.error(error);
    }
  },

  addUser: async ({ name, description, images }: AddTodo) => {
    try {
      const formData = new FormData();
      formData.append("Name", name);
      formData.append("Description", description);
      if (images) formData.append("Images", images);

      await fetch(API, { method: "POST", body: formData });
      await get().getTodo();
    } catch (error) {
      console.error(error);
    }
  },

  editUser: async (user: Todo) => {
    try {
      await fetch(`${API}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      await get().getTodo();
    } catch (error) {
      console.error(error);
    }
  },

  toggleCheckbox: async (user: Todo) => {
    try {
      await fetch(`http://37.27.29.18:8001/completed?id=${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...user, isCompleted: !user.isCompleted }),
      });
      await get().getTodo();
    } catch (error) {
      console.error(error);
    }
  },
}));
