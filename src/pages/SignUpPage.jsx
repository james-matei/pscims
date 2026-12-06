import { useEffect, useState } from "react";
import FormField from "../components/ui/FormField";
import PrimaryButton from "../components/ui/PrimaryButton";

const INITIAL_IDENTITY_DETAILS = {
  firstName: "",
  middleName: "",
  surname: "",
  dateOfBirth: "",
  sexGender: "",
  nationality: "",
  ethnicity: "",
};

/**
 * Identity verification / Sign Up page (/register).
 * Keeps field names, order, read-only fields, busy overlay, and result modal.
 */
export default function SignUpPage() {
  const [idNumber, setIdNumber] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [identityDetails, setIdentityDetails] = useState(INITIAL_IDENTITY_DETAILS);
  const [isVerifying, setIsVerifying] = useState(false);
  const [resultModal, setResultModal] = useState(null);

  useEffect(() => {
    if (!resultModal) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setResultModal(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [resultModal]);

  const handleVerify = (event) => {
    event.preventDefault();
    const errors = {};
    if (!idNumber.trim()) errors.idNumber = "ID Number is required.";
    if (!serialNumber.trim()) errors.serialNumber = "Serial Number is required.";

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsVerifying(true);
    window.setTimeout(() => {
      setIsVerifying(false);

      const isValidFormat =
        /^[A-Za-z0-9]{6,15}$/.test(idNumber.trim()) &&
        /^[A-Za-z0-9]{4,15}$/.test(serialNumber.trim()) &&
        serialNumber.trim() !== "0000";

      if (isValidFormat) {
        setIdentityDetails({
          firstName: "Wanjiku",
          middleName: "Muthoni",
          surname: "Kamau",
          dateOfBirth: "1998-04-12",
          sexGender: "Female",
          nationality: "Kenyan",
          ethnicity: "Kenyan",
        });
        setResultModal({
          status: "success",
          title: "Verification Successful",
          message:
            "Your identity details have been verified and populated below.",
        });
      } else {
        setIdentityDetails(INITIAL_IDENTITY_DETAILS);
        setResultModal({
          status: "error",
          title: "Verification Failed",
          message:
            "Could not verify the ID Number and Serial Number provided. Please check your details and try again.",
        });
      }
    }, 900);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-4">
        Register / Sign Up
      </h1>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8">
        <form onSubmit={handleVerify} noValidate>
          {/* Section 1: ID Number and Serial Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              id="id-number"
              name="idNumber"
              label="ID Number"
              required
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              placeholder="Enter ID number"
              helperText="Enter digits only, without spaces."
              error={fieldErrors.idNumber}
            />

            <FormField
              id="serial-number"
              name="serialNumber"
              label="Serial Number"
              required
              value={serialNumber}
              onChange={(e) => setSerialNumber(e.target.value)}
              placeholder="Enter serial number"
              helperText="Use the serial number printed on your ID card."
              error={fieldErrors.serialNumber}
            />
          </div>

          <div className="mt-5">
            <PrimaryButton type="submit" className="h-11 px-8">
              Verify
            </PrimaryButton>
          </div>
        </form>

        <hr className="border-t border-slate-200 my-6" />

        {/* Section 2: Read-only Verified Identity Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            id="first-name"
            name="firstName"
            label="First Name"
            value={identityDetails.firstName}
            readOnly
          />

          <FormField
            id="middle-name"
            name="middleName"
            label="Middle Name"
            value={identityDetails.middleName}
            readOnly
          />

          <FormField
            id="surname"
            name="surname"
            label="Surname"
            value={identityDetails.surname}
            readOnly
          />

          <div className="hidden md:block" aria-hidden="true" />

          <FormField
            id="date-of-birth"
            name="dateOfBirth"
            label="Date of birth"
            value={identityDetails.dateOfBirth}
            readOnly
          />

          <FormField
            id="sex-gender"
            name="sexGender"
            label="Sex / Gender"
            value={identityDetails.sexGender}
            readOnly
          />

          <FormField
            id="nationality"
            name="nationality"
            label="Nationality"
            value={identityDetails.nationality}
            readOnly
          />

          <FormField
            id="ethnicity"
            name="ethnicity"
            label="Ethnicity"
            value={identityDetails.ethnicity}
            readOnly
          />
        </div>
      </div>

      {/* Busy Verification Overlay */}
      {isVerifying && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="verifying-title"
          aria-busy="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60"
        >
          <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 max-w-md w-full space-y-4">
            <div>
              <h2
                id="verifying-title"
                className="text-lg font-bold text-slate-900"
              >
                Please wait
              </h2>
              <p className="text-sm text-slate-700 mt-1">
                Verifying your details
              </p>
            </div>

            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-emerald-600 rounded-full animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </div>
      )}

      {/* Verification Result Modal */}
      {resultModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="result-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60"
          onClick={() => setResultModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 max-w-md w-full space-y-4"
          >
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full w-full rounded-full ${
                  resultModal.status === "success"
                    ? "bg-emerald-600"
                    : "bg-red-600"
                }`}
              />
            </div>

            <div>
              <h2
                id="result-modal-title"
                className="text-lg font-bold text-slate-900"
              >
                {resultModal.title}
              </h2>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                {resultModal.message}
              </p>
            </div>

            <div className="flex justify-end pt-1">
              <PrimaryButton
                type="button"
                onClick={() => setResultModal(null)}
                className="h-10 px-6"
              >
                OK
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
