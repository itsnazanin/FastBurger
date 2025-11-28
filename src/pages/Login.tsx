import { useState } from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);


  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });

      const token = res.data.accessToken;

      if (rememberMe) {
        localStorage.setItem("token", token);
      } else {
        sessionStorage.setItem("token", token);
      }

      navigate("/dashboard");

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError("ایمیل یا رمز اشتباه است!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-red-500 via-orange-500 to-yellow-400 flex justify-center items-center flex-col">
      <div className="flex flex-col justify-center items-center gap-3 w-full h-fit">
        <img className="bg-white rounded-full w-25 shadow-2xl" src={logo} alt="logo" />
        <h1 className="text-white font-bold text-[35px] drop-shadow-md">فـــست برگـــر</h1>
        <p className="text-white relative bottom-4 text-[16px] drop-shadow-md">انتخاب اول و آخرته</p>

        <div className="w-[31%] bg-white pt-12 rounded-3xl flex justify-center items-center flex-col">
          
          <h1 className="font-bold text-[28px]"> به فست فودی ما خوش امدید!</h1>
          <p className=" text-[16px] text-gray-500">برای سفارش وعده موردعلاقت وارد شو</p>

          {/* فرم اصلی */}
          <form onSubmit={handleLogin} className="flex flex-col p-6 w-[85%]">

            <label className="font-semibold" htmlFor="email">ایمیل</label>
            <input
              className="p-4 rounded-xl border-2 border-gray-300 mt-2"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="nazanin@khandan.com"
            />

            <label className="font-semibold py-6" htmlFor="password">رمز عبور</label>
            <input
              className="p-4 rounded-xl border-2 border-gray-300"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="********"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="flex justify-between w-full py-2">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label>مرا به خاطر بسپار</label>
              </div>
              <p className="text-red-600 hover:underline cursor-pointer">فراموشی رمز عبور؟</p>
            </div>

            <button
              className="w-full bg-linear-to-r from-red-600 to-orange-500 p-2.5 mt-4 rounded-xl text-xl text-white font-bold"
              type="submit"
              disabled={loading}
            >
              {loading ? "در حال ورود..." : "ورود"}
            </button>

            <div className="mt-6 mb-6 flex items-center">
              <div className="flex-1 border-t-2 border-gray-300"></div>
              <span className="px-4 text-gray-500 text-sm font-semibold">یــا</span>
              <div className="flex-1 border-t-2 border-gray-300"></div>
            </div>

            <div className="text-center">
              <p className="text-gray-600">
                حساب کاربری ندارید؟
                <button className="text-red-600 hover:underline pr-2">ساخت حساب کاربری</button>
              </p>
            </div>
          </form>
        </div>
      </div>

      <p className="text-center text-white text-sm mt-6 drop-shadow">
        © تمامی حقوق سایت برای فست فودی فست برگر می باشد.
      </p>
    </div>
  );
};

export default Login;
