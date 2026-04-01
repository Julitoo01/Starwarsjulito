export const initialStore = () => {
  return {
    message: null,
    todos: [
      { id: 1, title: "Make the bed", background: null },
      { id: 2, title: "Do my homework", background: null }
    ],
    favorites: JSON.parse(localStorage.getItem("favorites")) || [] 
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {

    case "add_task": {
      const { id, color } = action.payload;
      return {
        ...store,
        todos: store.todos.map(todo =>
          todo.id === id ? { ...todo, background: color } : todo
        )
      };
    }

    case "addFavorite": {
      if (store.favorites.includes(action.payload)) return store;
      const newFavs = [...store.favorites, action.payload];
      localStorage.setItem("favorites", JSON.stringify(newFavs));
      return { ...store, favorites: newFavs };
    }

    case "removeFavorite": {
      const newFavs = store.favorites.filter(fav => fav !== action.payload);
      localStorage.setItem("favorites", JSON.stringify(newFavs));
      return { ...store, favorites: newFavs };
    }

    default:
      return store;
  }
}