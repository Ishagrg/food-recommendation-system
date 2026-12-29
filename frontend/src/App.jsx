import { useEffect, useState } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import Header from './components/Header.jsx';
import Loading from './components/Loading.jsx';
import Message from './components/Message.jsx';
import Dish from './pages/Dish.jsx';
import Dishes from './pages/Dishes.jsx';
import Favourites from './pages/Favourites.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Restaurant from './pages/Restaurant.jsx';
import Restaurants from './pages/Restaurants.jsx';
import Taste from './pages/Taste.jsx';

// Pages inside this route are only for logged-in users.
function LoggedIn() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

// Login and register are only for visitors.
function LoggedOut() {
  const { user } = useAuth();
  if (!user) return <Outlet />;
  return <Navigate to={user.tastes ? '/dishes' : '/taste'} replace />;
}

export default function App() {
  const { user, loading, error } = useAuth();
  // The last restaurant search. It lives only in memory, because Google does not allow us to store it.
  const [search, setSearch] = useState(null);

  // Forget the search after logging out, so the next person cannot see it.
  useEffect(() => {
    if (!user) setSearch(null);
  }, [user]);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-10">
        {loading && <Loading />}
        {error && (
          <Message title="Something went wrong" text={error}>
            <button type="button" className="button" onClick={() => window.location.reload()}>
              Try again
            </button>
          </Message>
        )}
        {!loading && !error && (
          <Routes>
            <Route element={<LoggedOut />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
            <Route element={<LoggedIn />}>
              <Route path="/taste" element={<Taste />} />
              <Route
                path="/dishes"
                element={user?.tastes ? <Dishes /> : <Navigate to="/taste" replace />}
              />
              <Route path="/dishes/:id" element={<Dish />} />
              <Route
                path="/dishes/:id/restaurants"
                element={<Restaurants search={search} setSearch={setSearch} />}
              />
              <Route path="/restaurants/:placeId" element={<Restaurant />} />
              <Route path="/favourites" element={<Favourites />} />
            </Route>
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        )}
      </main>
    </>
  );
}
