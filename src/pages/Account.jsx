const Account = () => {
  return (
    <div className="min-h-screen bg-[#f7f8f9] flex justify-center">
      {/* Mobile Screen */}
      <div className="w-full min-h-screen bg-[#f7f8f9]">
        {/* Header */}
        <div className="w-full h-[68px] bg-white flex items-center px-5 shadow-sm">
          <h1 className="text-[20px] font-semibold text-[#1d2226]">
            Account Settings
          </h1>
        </div>

        {/* Profile Section */}
        <div className="px-5 py-8 border-b border-dashed border-gray-300">
          <div className="flex items-start gap-5">
            {/* Profile Image */}
            <div className="relative">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                className="w-[76px] h-[76px] rounded-full object-cover"
              />

              {/* Camera Icon */}
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#6c25ff] rounded-full flex items-center justify-center text-white text-xs">
                📷
              </div>
            </div>

            {/* User Info */}
            <div>
              <h2 className="text-[16px] font-bold text-[#1d2226]">
                Marry Doe
              </h2>

              <p className="text-[14px] text-[#1d2226] mt-1">Marry@Gmail.Com</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-[14px] text-[#1d2226] leading-6 mt-6">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
};

export default Account;
