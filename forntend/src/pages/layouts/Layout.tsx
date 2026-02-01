import { Outlet } from "react-router-dom";
import { useRef } from "react";

export default function Layout() {
  const nodeRef = useRef(null);

  return (
    <div>
      <div ref={nodeRef}>
        <Outlet />
      </div>
    </div>
  );
}
