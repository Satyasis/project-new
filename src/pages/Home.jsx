import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex justify-center bg-[#f7f8f9]">
      <div className="w-[375px] min-h-screen bg-[#f7f8f9] relative">
        <div className="absolute bottom-10 px-5 w-full">
          <h1 className="text-[32px] font-bold text-[#1d2226] leading-[40px]">
            Welcome to PopX
          </h1>

          <p className="text-[#919191] text-[18px] mt-3 leading-7">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          <button
            onClick={() => navigate("/register")}
            className="w-full h-[46px] bg-[#6c25ff] text-white rounded-md mt-8 font-semibold"
          >
            Create Account
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full h-[46px] bg-[#cebafb] text-[#1d2226] rounded-md mt-4 font-semibold"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
