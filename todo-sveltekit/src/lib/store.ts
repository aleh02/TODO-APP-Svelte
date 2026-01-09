import { browser } from "$app/environment";
import { writable } from "svelte/store";
import type { List } from './model';

const STORAGE_KEY = 'todo-sveltekit';

function uid() {
    return crypto.randomUUID();
}

function load(): List[] {
    if(!browser) return [];
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

export const listsStore = writable<List[]>(load());

listsStore.subscribe((v) => {
    if(browser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
    }
});

export function createList(name: string) {
    const trimmed = name.trim();
    if(!trimmed) return;

    listsStore.update((lists) => [
        ...lists, 
        { id: uid(), name: trimmed, todos: [] }
    ]);
}

export function renameList(listId: string, name: string){
    const trimmed = name.trim();
    if(!trimmed) return;

    listsStore.update((lists) => 
        lists.map((l) => 
            (l.id === listId ? { ...l, name: trimmed } : l)));
}

export function deleteList(listId: string){
    listsStore.update((lists) =>
        lists.filter((l) => l.id !== listId));
}

export function addTodo(listId: string, text: string) {
    const trimmed = text.trim();
    if(!trimmed) return;

    listsStore.update((lists) =>
        lists.map((l) =>
            l.id === listId ? {
                ...l,
                todos: [...l.todos, 
                    { id: uid(), text: trimmed, completed: "ongoing"}
                ]
            } 
            : l
        )
    );
}

export function toggleTodo(listId: string, todoId: string) {
	listsStore.update((lists) =>
		lists.map((l) =>
			l.id === listId
				? {
						...l,
						todos: l.todos.map((t) =>
							t.id === todoId
								? { ...t, completed: t.completed === "done" ? "ongoing" : "done" }
								: t
						)
				  }
				: l
		)
	);
}

export function deleteTodo(listId: string, todoId: string) {
	listsStore.update((lists) =>
		lists.map((l) =>
			l.id === listId ? { ...l, todos: l.todos.filter((t) => t.id !== todoId) } : l
		)
	);
}