import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router";
import kenyaCoatOfArms from "../assets/brand/kenya-coat-of-arms.png";
import FormField from "../components/ui/FormField";
import PrimaryButton from "../components/ui/PrimaryButton";
import SecondaryButton from "../components/ui/SecondaryButton";

const linkClass =
  "inline-block text-sm font-normal text-emerald-800 underline underline-offset-2 hover:text-emerald-900 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2";

const registerLinkClass =
  "inline-block text-sm font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-900 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2";

/**
 * Applicant login page (/login).
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const [idNo, setIdNo] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!idNo.trim()) nextErrors.idNo = "IDNo is required.";
    if (!password.trim()) nextErrors.password = "Password is required.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage("");
      return;
    }

    setStatusMessage("Credentials validated. Signing in...");
  };

  return (
    <div className="py-4 sm:py-8">
      <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200 shadow-sm p-8">
        <div className="text-center mb-6">
          <img
            src={kenyaCoatOfArms}
            alt="Coat of Arms of the Republic of Kenya"
            className="h-20 mx-auto object-contain"
          />
          <p className="mt-3 text-sm font-semibold text-slate-700">
            Public Service Commission
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">User Login</h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormField
            id="login-idno"
            name="IDNo"
            label="IDNo"
            value={idNo}
            onChange={(e) => setIdNo(e.target.value)}
            placeholder="Enter your ID number"
            autoComplete="username"
            error={errors.idNo}
          />

          <FormField
            id="login-password"
            name="Password"
            label="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            }
          />

          {statusMessage && (
            <p
              role="status"
              className="text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5"
            >
              {statusMessage}
            </p>
          )}

          <div className="flex gap-3 pt-1">
            <PrimaryButton type="submit" className="flex-1 h-11">
              Login
            </PrimaryButton>
            <SecondaryButton
              type="button"
              onClick={handleBack}
              className="flex-1 h-11"
            >
              Back
            </SecondaryButton>
          </div>
        </form>

        <div className="mt-6 space-y-3 text-center">
          <div>
            <a href="#reset-sms" className={linkClass}>
              Forgot password? To reset via SMS Click here
            </a>
          </div>
          <div>
            <a href="#reset-email" className={linkClass}>
              Forgot password? To reset via Email Click here
            </a>
          </div>
          <div className="border-t border-slate-200 pt-3">
            <Link to="/register" className={registerLinkClass}>
              Not Registered? Click here to register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
