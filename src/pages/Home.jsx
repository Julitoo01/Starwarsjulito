
import { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {

  const { store, dispatch } = useGlobalReducer();
  const [people, setPeople] = useState([]);


  useEffect(() => {
    fetch("https://www.swapi.tech/api/people")
      .then(res => res.json())
      .then(data => setPeople(data.results))
      .catch(err => console.log(err));
  }, []);

  const getImage = (index) =>
    `https://starwars-visualguide.com/assets/img/characters/${index + 1}.jpg`;

  return (
    <>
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

      {/* GRID 3x3 */}
      <div className="container mt-4">
        <div className="row">

          {people.slice(0, 9).map((person, index) => (
            <div className="col-md-4 mb-4" key={person.uid}>
              <div className="card h-100">

                <img
                  src={getImage(index)}
                  className="card-img-top"
                  alt={person.name}
                  onError={(e) => e.target.src = "https://via.placeholder.com/300"}
                />

                <div className="card-body">
                  <h5 className="card-title">{person.name}</h5>
                  <p className="card-text">Personaje de Star Wars</p>

                  <div className="d-flex justify-content-between">
                    <button
                      className={`btn ${store.favorites.includes(person.name) ? "btn-success" : "btn-warning"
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