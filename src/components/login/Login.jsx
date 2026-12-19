import { useState } from "react";
import "./login.css";
import { globalContext } from "../../config/GlobalProvider";
import { useFormik } from "formik";
import { signupSchema, loginSchema } from "../../schema/loginSchema";

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);

  const loginValues = {
    name: "",
    email: "",
    password: "",
  };

  const {
    handleChange,
    handleSubmit,
    values,
    resetForm,
    errors,
    handleBlur,
    touched,
  } = useFormik({
    initialValues: loginValues,
    onSubmit: submitHandler,
    validationSchema: isSignUp ? signupSchema : loginSchema,
  });

  const { setUser } = globalContext();
  function submitHandler(values) {
    if (isSignUp) {
      setUser(values.name);
      console.log("Registered:", values);
    } else {
      console.log("Login:", values);
    }
    resetForm();

    const modalElement = document.getElementById("login");
    const modalInstance = window.bootstrap.Modal.getInstance(modalElement);
    modalInstance?.hide();
  }


  function toggle() {
    setIsSignUp(!isSignUp);
    resetForm();
  }

  return (
    <div
      className="modal fade"
      id="login"
      tabIndex="-1"
      aria-labelledby="loginModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content login-modal">
          <div className="modal-header border-0">
            <h4 className="modal-title fw-bold" id="loginModalLabel">
              {isSignUp ? "Create Account" : "Welcome Back!"}
            </h4>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          <div className="modal-body px-4 pb-4">
            <p className="text-muted">
              {isSignUp
                ? "Create your Stayora account and start exploring."
                : "Login to continue your journey with Stayora."}
            </p>

            <form onSubmit={handleSubmit}>
              {isSignUp && (
                <div className="mb-3">
                  <label className="form-label">Full Name</label>

                  <input
                    type="text"
                    name="name"
                    className={`form-control ${errors.name && touched.name ? "is-invalid" : null}`}
                    placeholder="Enter your full name"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.name}
                    required
                  />
                  {errors.name && touched.name && (
                    <span className="invalid-feedback">{errors.name}</span>
                  )}
                </div>
              )}
              <div className="mb-3">
                <label className="form-label">
                  {isSignUp ? "New User Email" : "Email Address"}
                </label>

                <input
                  type="email"
                  name="email"
                  className={`form-control ${errors.email && touched.email ? "is-invalid" : null}`}
                  placeholder="Enter your email"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  required
                />
                {errors.email && touched.email && (
                  <span className="invalid-feedback">{errors.email}</span>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">
                  {isSignUp ? "Set Password" : "Password"}
                </label>

                <input
                  type="password"
                  name="password"
                  className={`form-control ${errors.password && touched.password ? "is-invalid" : null}`}
                  placeholder={
                    isSignUp ? "Create a password" : "Enter your password"
                  }
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.password}
                  required
                />
                {errors.password && touched.password && (
                  <span className="invalid-feedback">{errors.password}</span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-custom w-100 rounded-pill mt-3"
              >
                {isSignUp ? "Sign Up" : "Login"}
              </button>
            </form>

            <p className="text-center mt-3 mb-0">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                type="button"
                className={`btn ${isSignUp ? "btn-primary" : "btn-success"} rounded-pill py-1 px-3`}
                onClick={toggle}
              >
                {isSignUp ? "Login" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
