import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex justify-center bg-[#f7f8f9]">
      <div className="w-[375px] min-h-screen px-5 py-10">
        <h1 className="text-[32px] font-bold leading-[40px] text-[#1d2226]">
          Signin to your
          <br />
          PopX account
        </h1>

        <p className="text-[#919191] text-[18px] mt-3 leading-7">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="mt-8">
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-[#6c25ff] font-semibold">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter email address"
              className="w-full h-[46px] border border-gray-300 rounded-md px-4 outline-none"
            />
          </div>
        </div>

        <div className="mt-5">
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-[#6c25ff] font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="w-full h-[46px] border border-gray-300 rounded-md px-4 outline-none"
            />
          </div>
        </div>

        <button
          onClick={() => navigate("/account")}
          className="w-full h-[46px] bg-[#cbcbcb] text-white rounded-md mt-6 font-semibold"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
