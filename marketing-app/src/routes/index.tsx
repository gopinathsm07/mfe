import { lazy, Suspense } from 'react';
import { useRoutes } from 'react-router-dom';

/* Lazy-loaded pages */
const UsersList = lazy(() => import('../pages/user/list'));
const AddUser = lazy(() => import('../pages/user/add-user'));

const AppRoutes = () => {
  const routes = useRoutes([
    { path: '/', element: <AddUser /> },
    { path: '/users/list', element: <UsersList /> },
    { path: '/users/add-user', element: <AddUser /> },
  ]);

  return (
    /* Inner Suspense for route-level loading */
    <Suspense fallback={<div>Loading page...</div>}>
      {routes}
    </Suspense>
  );
};

export default AppRoutes;
