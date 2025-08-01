import { useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../context/auth/authContext";
import type { TUser } from "../schemas/userType";

export const LoginPage = () => {
  let navigate = useNavigate();
  const authContext = useContext(AuthContext);

  const handleSubmit = (formData: FormData) => {
    const userName = formData.get("user-name")?.toString();
    const pass = formData.get("password")?.toString();
    const isAdmin = formData.get("is-admin")?.toString() === "on";

    // si user y pass no son vacío
    if (userName?.toLowerCase().trim() && pass?.toLowerCase().trim()) {
      const user: TUser = {
        id: userName,
        name: userName,
        isAdmin,
      };

      authContext.login(user);

      if (isAdmin) {
        navigate("/admin");
      } else {
        navigate("/products");
      }
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center h-100 text-white">
      <form action={handleSubmit} className="col-6">
        <h3>Login</h3>
        <div className="mb-3">
          <label htmlFor="user-name-input" className="form-label">
            User
          </label>
          <input
            type="text"
            name="user-name"
            id="user-name-input"
            className="form-control"
            placeholder="..."
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password-input" className="form-label">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password-input"
            className="form-control"
            placeholder="..."
          />
        </div>

        <div className="mb-3">
          <div className="form-check">
            <input
              type="checkbox"
              name="is-admin"
              id="is-admin-checkbox"
              className="form-check-input"
            />
            <label className="form-check-label" htmlFor="is-admin-checkbox">
              I'm admin
            </label>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </div>
  );
};
