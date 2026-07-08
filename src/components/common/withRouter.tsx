import type { ComponentType } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export function withRouter(Component: ComponentType<any>) {
  function ComponentWithRouter(props: any) {
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();

    const history = {
      push: (to: string) => navigate(to),
      replace: (to: string) => navigate(to, { replace: true }),
    };

    const match = {
      params,
    };

    return (
      <Component
        {...props}
        location={location}
        navigate={navigate}
        history={history}
        match={match}
      />
    );
  }

  return ComponentWithRouter;
}
