import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white">
      <h1 className="text-8xl font-bold">404</h1>

      <p className="mt-4 text-slate-400">
        Page Not Found
      </p>

      <button className="mt-8 rounded-xl bg-violet-600 px-6 py-3" onClick={()=>navigate('/')}>
        Go Home
      </button>
    </div>
  );
};
export default NotFound