import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

type RegisterForm = {
  email: string;
  password: string;
  confirmPassword: string;
};

function RegisterPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-[#0d1220] border border-white/[0.07] rounded-2xl p-8 w-full max-w-md">
        {/* Başlıq */}
        <div className="mb-8">
          <h1 className="text-white text-2xl font-bold mb-1">Qeydiyyat</h1>
        </div>

        {/* Forma */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email lazımdır" })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors"
              placeholder="email@example.com"
            />
            {errors.email && (
              <p className="text-red-400 text-xs">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Şifrə</label>
            <input
              type="password"
              {...register("password", { required: "Şifrə lazımdır" })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-400 text-xs">{errors.password.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Şifrəni təkrarla</label>
            <input
              type="password"
              {...register("confirmPassword", {
                required: "Şifrə lazımdır",
                validate: (val) =>
                  val === getValues("password") || "Şifrələr uyğun deyil",
              })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors"
              placeholder="••••••••"
            />
            {errors.confirmPassword && (
              <p className="text-red-400 text-xs">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors mt-2"
          >
            Qeydiyyatdan keç
          </button>
        </form>

        {/* Register linki */}
        <p className="text-white/40 text-sm text-center mt-6">
          Hesabın var?{" "}
          <Link
            to="/login"
            className="text-blue-400 hover:text-blue-300 transition-colors"
          >
            Giriş
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
