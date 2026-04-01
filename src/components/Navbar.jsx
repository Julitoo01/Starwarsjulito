
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();

  return (
    <nav className="navbar bg-body-tertiary">
      <div className="container-fluid">

        <a className="navbar-brand">Star Wars</a>

        <div className="dropdown">
          <button className="btn btn-warning dropdown-toggle" data-bs-toggle="dropdown">
            Favoritos ({store.favorites.length})
          </button>

          <ul className="dropdown-menu dropdown-menu-end">
            {store.favorites.length === 0 ? (
              <li className="dropdown-item">No hay favoritos</li>
            ) : (
              store.favorites.map((fav, index) => (
                <li key={index} className="dropdown-item d-flex justify-content-between">
                  {fav}
                  <span
                    style={{ cursor: "pointer" }}
                    onClick={() => dispatch({ type: "removeFavorite", payload: fav })}
                  >
                    ❌
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>

      </div>
    </nav>
  );
};