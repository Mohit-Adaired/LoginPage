import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import "./form.css";

function LoginForm() {
  const [rememberMe, setRememberMe] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    }),

    onSubmit: (values) => {
      alert(
        `Email: ${values.email}\nPassword: ${values.password}\nRemember Me: ${rememberMe}`
      );
    },
  });

  return (
    <div className="page">
      <form onSubmit={formik.handleSubmit} className="login-card">
        <h1>Sign In to your Account</h1>
        <p className="subtitle">
          Lorem Ipsum has been the industry's standard dummy
        </p>

     
        <div className="field">
          <label>Email Address *</label>
          <input
            type="email"
            name="email"
            placeholder="example@email.com"
            {...formik.getFieldProps("email")}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="error">{formik.errors.email}</div>
          )}
        </div>

             <div className="field">
          <label>Password *</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            {...formik.getFieldProps("password")}
          />
          {formik.touched.password && formik.errors.password && (
            <div className="error">{formik.errors.password}</div>
          )}
        </div>

             <div className="options">
          <label className="remember">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember password?
          </label>

          <button
            id="forgot"
            type="button"
            className="link"
            onClick={() => alert("Forgot password")}
          >
            Forgot password?
          </button>
        </div>
          <div id="button">
             <button type="submit" className="btn primary">
          Sign In
        </button>

        <button type="button" className="btn-otp">
          Sign In with OTP
        </button>
            </div>
             <div className="divider">
          <span>OR </span>
        </div>

             <button type="button" className="g-btn">
          <img
            src="https://t4.ftcdn.net/jpg/03/08/54/37/240_F_308543787_DmPo1IELtKY9hG8E8GlW8KHEsRC7JiDN.jpg"
            alt="Google"
            id="gicon"
          />
          Login with Google
        </button>

        <p className="register">
          Don’t have a getreviews.buzz account? <button id="reg" onClick={()=> alert("registration page")}><strong>Register now</strong></button>
        </p>
      </form>
    </div>
  );
}

export default LoginForm;
