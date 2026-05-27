import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex justify-center bg-[#f7f8f9]">
      <div className="w-[375px] min-h-screen px-5 py-10 relative">
        <h1 className="text-[32px] font-bold leading-[40px] text-[#1d2226]">
          Create your
          <br />
          PopX account
        </h1>

        <div className="mt-8 space-y-5">
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-[#6c25ff] font-semibold">
              Full Name*
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full h-[46px] border border-gray-300 rounded-md px-4 outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-[#6c25ff] font-semibold">
              Phone Number*
            </label>
            <input
              type="text"
              placeholder="Phone number"
              className="w-full h-[46px] border border-gray-300 rounded-md px-4 outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-[#6c25ff] font-semibold">
              Email Address*
            </label>
            <input
              type="email"
              placeholder="Email address"
              className="w-full h-[46px] border border-gray-300 rounded-md px-4 outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-[#6c25ff] font-semibold">
              Password*
            </label>
            <input
              type="password"
              placeholder="Password"
              className="w-full h-[46px] border border-gray-300 rounded-md px-4 outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-[#6c25ff] font-semibold">
              Company Name*
            </label>
            <input
              type="text"
              placeholder="Company name"
              className="w-full h-[46px] border border-gray-300 rounded-md px-4 outline-none"
            />
          </div>
        </div>

        <div className="mt-6">
          <p className="font-semibold text-[#1d2226]">Are you an Agency?*</p>

          <div className="flex gap-8 mt-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="agency"
                className="accent-[#6c25ff] w-5 h-5"
              />
              Yes
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="agency"
                className="accent-[#6c25ff] w-5 h-5"
              />
              No
            </label>
          </div>
        </div>

        <button
          onClick={() => navigate("/account")}
          className="absolute bottom-10 left-5 right-5 h-[46px] bg-[#6c25ff] text-white rounded-md font-semibold"
        >
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Register;
