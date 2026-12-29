import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { GuestRoute } from '@/routes/GuestRoute';
import { PATHS } from '@/routes/paths';
import { PrivateRoute } from '@/routes/PrivateRoute';

const Home = lazy(() => import('@/pages/Home/Home'));
const About = lazy(() => import('@/pages/About/About'));
const Chat = lazy(() => import('@/pages/Chat/Chat'));
const Schemes = lazy(() => import('@/pages/Schemes/Schemes'));
const Login = lazy(() => import('@/pages/Login/Login'));
const Register = lazy(() => import('@/pages/Register/Register'));
const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'));
const NotFound = lazy(() => import('@/pages/NotFound/NotFound'));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={PATHS.home} element={<Home />} />
        <Route path={PATHS.about} element={<About />} />
        <Route path={PATHS.chat} element={<Chat />} />
        <Route path={PATHS.schemes} element={<Schemes />} />
        <Route element={<GuestRoute />}>
          <Route path={PATHS.login} element={<Login />} />
          <Route path={PATHS.register} element={<Register />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path={PATHS.dashboard} element={<Dashboard />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
