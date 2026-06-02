import { useDispatch, useSelector } from 'react-redux';
import Messages from './components/Messages/Messages';
import Authentication from './pages/Authentication/Authentication';
import HomePage from './pages/Authentication/HomePage/HomePage';
import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { getProfileAction } from './Redux/Auth/auth.action';

function App() {
  const jwt = localStorage.getItem("jwt");
  const dispatch = useDispatch();
  const { auth, loading } = useSelector(store => store); // ✅ clean destructure

  useEffect(() => {
    if (jwt) {
      dispatch(getProfileAction(jwt)); // ✅ only fetch if jwt exists
    }
  }, [jwt, dispatch]);

  if (loading) {
    return <div>Loading...</div>; // ✅ prevents flashing / incorrect redirect
  }

  return (
    <Routes>
      <Route path="/messages" element={<Messages />} />
      <Route
        path="/*"
        element={
          auth.user ? <HomePage /> : <Authentication />
        }
      />
      <Route path="/auth" element={<Authentication />} />
    </Routes>
  );
}

export default App;

