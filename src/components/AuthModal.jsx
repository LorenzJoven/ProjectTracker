import { useState } from "react";
import { signInUser, signUpUser } from "../services/authService";

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState("signin");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isClosing, setIsClosing] = useState(false);

  // sign in fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // sign up fields
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [country, setCountry] = useState("PH");
  const [phone, setPhone] = useState("");
  const [education, setEducation] = useState("");

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 200);
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (mode === "signin") {
        await signInUser(email, password);
      } else {
        await signUpUser({
          email,
          password,
          fullName,
          address,
          country,
          phone,
          education,
        });
      }
      handleClose();
    } catch (err) {
      setError(
        err.code
          ? err.code.replace("auth/", "").replaceAll("-", " ")
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className={`fixed inset-0 z-50 flex items-center justify-center
      bg-black/50 backdrop-blur-sm transition-opacity duration-200
      ${isClosing ? "opacity-0" : "opacity-100"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-sm rounded-xl bg-white p-6 shadow-xl
        transition-all duration-200
        ${isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"}`}
      >
        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="text-xl font-semibold">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </h2>
          <p className="text-sm text-gray-500">
            {mode === "signin"
              ? "Welcome back"
              : "Fill in your details to sign up"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <>
              <input
                type="text"
                placeholder="Full name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />

              <textarea
                placeholder="Address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />

              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
              >
                <option value="PH">🇵🇭 Philippines</option>
                <option value="US">🇺🇸 United States</option>
                <option value="JP">🇯🇵 Japan</option>
              </select>

              <input
                type="tel"
                placeholder="Phone number"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />

              <select
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                required
                className="w-full rounded-lg border px-3 py-2 text-sm"
              >
                <option value="">Education level</option>
                <option value="highschool">High School</option>
                <option value="college">College</option>
                <option value="vocational">Vocational</option>
                <option value="graduate">Graduate</option>
                <option value="other">Other</option>
              </select>
            </>
          )}

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />

          {/* Password with toggle */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 pr-10 text-sm"
            />

            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {error && (
            <p className="text-sm text-red-500 capitalize">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "signin"
              ? "Sign In"
              : "Sign Up"}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-4 text-center text-sm">
          {mode === "signin" ? (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => {
                  setMode("signup");
                  setError("");
                }}
                className="text-blue-600 hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => {
                  setMode("signin");
                  setError("");
                }}
                className="text-blue-600 hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </div>

        <button
          onClick={handleClose}
          className="mt-4 w-full text-sm text-gray-500 hover:text-gray-800 underline"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
