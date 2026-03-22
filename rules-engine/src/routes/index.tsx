import { lazy, Suspense } from 'react';
import { useRoutes } from 'react-router-dom';

/* Lazy-loaded pages */
const WorkflowList = lazy(() => import('../pages/workflow/list'));
const AddWorkflow = lazy(() => import('../pages/workflow/add-workflow'));

const AppRoutes = () => {
  const routes = useRoutes([
    { path: '/', element: <WorkflowList /> },
    { path: '/workflow', element: <WorkflowList /> },
    { path: '/workflow/add-workflow', element: <AddWorkflow /> },
  ]);

  return (
    /* Inner Suspense for route-level loading */
    <Suspense fallback={<div>Loading page...</div>}>
      {routes}
    </Suspense>
  );
};

export default AppRoutes;
