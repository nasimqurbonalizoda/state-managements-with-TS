import { atom } from 'jotai';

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


export const dataAtom = atom<Todo[]>([]);

export const getUserAtom = atom(null, async (get, set) => {
  try {
    const res = await fetch(API);
    const json = await res.json();
    set(dataAtom, Array.isArray(json) ? json : json.data || []);
  } catch (error) {
    console.error(error);
    set(dataAtom, []);
  }
});

export const addUserAtom = atom(null, async (get, set, newUser: AddTodo) => {
  try {
    const formData = new FormData();
    formData.append("Name", newUser.name);
    formData.append("Description", newUser.description);
    if (newUser.images) formData.append("Images", newUser.images);
    await fetch(API, {
      method: "POST",
      body: formData,
    });
    set(getUserAtom);
  } catch (error) {
    console.error(error);
  }
});

export const editUserAtom = atom(null, async (get, set, user: Todo) => {
  try {
    await fetch(`${API}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    set(getUserAtom);
  } catch (error) {
    console.error(error);
  }
});

export const toggleCheckboxAtom = atom(null, async (get, set, user: Todo) => {
  try {
    await fetch(`http://37.27.29.18:8001/completed?id=${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...user, isCompleted: !user.isCompleted }),
    });
    set(getUserAtom);
  } catch (error) {
    console.error(error);
  }
});


export const deleteUserAtom = atom(null, async (get, set, id: number) => {
  try {
    await fetch(`${API}?id=${id}`, 
        { method: "DELETE" });
    set(getUserAtom);
  } catch (error) {
    console.error(error);
  }
});
