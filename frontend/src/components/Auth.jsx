import "./Auth.css";
import { useNavigate } from "react-router-dom";

const Auth = ({
  type,
  onSubmit,
  setEmail,
  setPassword,
  setName,
  loading,
  error,
}) => {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      {/* LEFT */}
      <div className="auth-left">
        <h1>ResuAI</h1>
        <p>AI-powered resume insights for your dream job</p>
      </div>

      {/* RIGHT */}
      <div className="auth-right">
        <div className="auth-card">
          <h2>{type === "login" ? "Welcome Back" : "Create Account"}</h2>

          {/* ❌ Error message */}
          {error && <p className="error">{error}</p>}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!loading) onSubmit();
            }}
          >
            {/* Signup only */}
            {type === "signup" && (
              <input
                type="text"
                placeholder="Full Name"
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* Button */}
            <button type="submit" disabled={loading}>
              {loading
                ? type === "login"
                  ? "Logging in..."
                  : "Creating account..."
                : type === "login"
                  ? "Login"
                  : "Sign Up"}
            </button>
          </form>

          {/* 🔗 Navigation switch */}
          <p className="auth-switch">
            {type === "login" ? (
              <>
                Don't have an account?{" "}
                <span className="link" onClick={() => navigate("/")}>
                  Sign Up
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span className="link" onClick={() => navigate("/login")}>
                  Login
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
