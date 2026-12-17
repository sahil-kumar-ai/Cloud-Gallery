import { Toaster } from 'react-hot-toast'
import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout';
import PhotoPage from './pages/PhotoPage';
import AlbumPage from './pages/AlbumPage';
import AlbumDetailPage from './pages/AlbumDetailPage';
import TrashPage from './pages/TrashPage';
import AuthPage from './pages/AuthPage';
import FavouritePage from './pages/Favouriteage';

export default function ComponentName() {
  return (
    <>
      <Toaster position='bottom-right' />

      <Routes>
        <Route path='/login' element={<AuthPage />} />

        {/* Protected Routes */ }
        <Route element={<AppLayout />}>   {/* This Is For Layout */ }
          <Route path='/' element={<PhotoPage />} />
          <Route path='/favourites' element={<FavouritePage />} />
          <Route path='/albums' element={<AlbumPage />} />
          <Route path='/albums/:id' element={<AlbumDetailPage />} />
          <Route path='/trash' element={ <TrashPage /> } />
        </Route>

        {/* Fallback Route */}
        <Route path="*" element=<Navigate to='/' replace /> />
      </Routes>
    </>
  );
}
