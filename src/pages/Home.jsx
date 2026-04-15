import { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://rawcdn.githack.com/akabab/starwars-api/0.2.1/api/all.json")
      .then(res => res.json())
      .then(data => {
        setPeople(data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-5">Cargando personajes...</p>;
  }

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">

          <a className="navbar-brand">Star Wars</a>

          <div className="dropdown">
            <button className="btn btn-warning dropdown-toggle" data-bs-toggle="dropdown">
              Favoritos ({store.favorites.length})
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              {store.favorites.length === 0 ? (
                <li className="dropdown-item text-muted">
                  No hay favoritos
                </li>
              ) : (
                store.favorites.map((fav) => (
                  <li key={fav} className="dropdown-item d-flex justify-content-between">
                    {fav}
                    <span
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        dispatch({
                          type: "removeFavorite",
                          payload: fav
                        })
                      }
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

      {/* GRID */}
      <div className="container mt-4">
        <div className="row">

          {people.slice(0, 9).map((person) => (
            <div className="col-md-4 mb-4" key={person.id}>
              <div className="card h-100 shadow-sm">

                {/* IMAGE */}
                <img
                  src={person.image}
                  className="card-img-top fixed-img"
                  alt={person.name}
                />

                <div className="card-body">

                  <h5 className="card-title">{person.name}</h5>

                  <p className="card-text">
                    {person.species || "Personaje de Star Wars"}
                  </p>

                  <div className="d-flex justify-content-between">

                    {/* FAVORITOS */}
                    <button
                      className={`btn ${
                        store.favorites.includes(person.name)
                          ? "btn-success"
                          : "btn-warning"
                      }`}
                      onClick={() =>
                        dispatch({
                          type: store.favorites.includes(person.name)
                            ? "removeFavorite"
                            : "addFavorite",
                          payload: person.name
                        })
                      }
                    >
                      ❤️
                    </button>

                    {/* SABER MÁS */}
                    <button
                      className="btn btn-primary"
                      onClick={() =>
                        alert(
                          `Nombre: ${person.name}\nAltura: ${person.height || "N/A"}\nGénero: ${person.gender || "N/A"}`
                        )
                      }
                    >
                      Saber más
                    </button>

                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
};